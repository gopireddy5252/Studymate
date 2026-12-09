package com.studymate.bookdiscovery.provider;

import com.fasterxml.jackson.databind.JsonNode;
import com.studymate.bookdiscovery.dto.BookDiscoveryItemDto;
import com.studymate.config.AppProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Component
public class GoogleBooksProvider implements BookMetadataProvider {

    private static final Logger log = LoggerFactory.getLogger(GoogleBooksProvider.class);
    private final RestClient restClient;
    private final AppProperties appProperties;

    public GoogleBooksProvider(RestClient.Builder builder, AppProperties appProperties) {
        this.restClient = builder.baseUrl("https://www.googleapis.com").build();
        this.appProperties = appProperties;
    }

    @Override
    public String getProviderCode() {
        return "GOOGLE_BOOKS";
    }

    @Override
    public List<BookDiscoveryItemDto> search(String query, int limit) {
        if (query == null || query.isBlank()) {
            return List.of();
        }
        try {
            JsonNode root = restClient.get()
                    .uri(uriBuilder -> {
                        var b = uriBuilder
                                .path("/books/v1/volumes")
                                .queryParam("q", query.trim())
                                .queryParam("maxResults", Math.min(limit, 10));
                        if (StringUtils.hasText(appProperties.getBooks().getGoogleBooksApiKey())) {
                            b.queryParam("key", appProperties.getBooks().getGoogleBooksApiKey());
                        }
                        return b.build();
                    })
                    .retrieve()
                    .body(JsonNode.class);

            if (root == null || !root.has("items")) {
                return List.of();
            }

            List<BookDiscoveryItemDto> results = new ArrayList<>();
            for (JsonNode item : root.get("items")) {
                String id = item.path("id").asText("");
                JsonNode info = item.path("volumeInfo");
                JsonNode access = item.path("accessInfo");

                String title = info.path("title").asText("Untitled Book");
                String authors = joinArray(info.get("authors"), "Author not listed");
                String publisher = info.path("publisher").asText("Google Books Entry");
                Integer year = parseYear(info.path("publishedDate").asText(""));
                String isbn13 = extractIsbn13(info.get("industryIdentifiers"));
                String thumbnail = info.path("imageLinks").path("thumbnail").asText(null);
                if (thumbnail != null && thumbnail.startsWith("http://")) {
                    thumbnail = "https://" + thumbnail.substring(7);
                }
                String previewLink = info.path("previewLink").asText(info.path("infoLink").asText("https://books.google.com"));
                boolean publicDomain = access.path("publicDomain").asBoolean(false);

                results.add(new BookDiscoveryItemDto(
                        "gb-" + id,
                        "Google Books (Live)",
                        title,
                        authors,
                        publisher,
                        null,
                        year,
                        isbn13,
                        "Online Textbook Search",
                        thumbnail,
                        previewLink,
                        publicDomain,
                        publicDomain ? "Public Domain (Google Books)" : "Preview & External Seller/Library Metadata",
                        false
                ));
            }
            return results;
        } catch (Exception ex) {
            log.warn("Google Books lookup failed for query '{}': {}", query, ex.getMessage());
            return List.of();
        }
    }

    private String joinArray(JsonNode node, String fallback) {
        if (node == null || !node.isArray() || node.isEmpty()) {
            return fallback;
        }
        List<String> items = new ArrayList<>();
        for (JsonNode n : node) {
            items.add(n.asText());
        }
        return String.join(", ", items);
    }

    private Integer parseYear(String publishedDate) {
        if (publishedDate != null && publishedDate.length() >= 4) {
            try {
                return Integer.parseInt(publishedDate.substring(0, 4));
            } catch (NumberFormatException ignored) {
                return null;
            }
        }
        return null;
    }

    private String extractIsbn13(JsonNode identifiers) {
        if (identifiers == null || !identifiers.isArray()) {
            return null;
        }
        String fallback = null;
        for (JsonNode idNode : identifiers) {
            String type = idNode.path("type").asText("");
            String value = idNode.path("identifier").asText("");
            if ("ISBN_13".equals(type)) {
                return value;
            }
            if (fallback == null && !value.isBlank()) {
                fallback = value;
            }
        }
        return fallback;
    }
}
