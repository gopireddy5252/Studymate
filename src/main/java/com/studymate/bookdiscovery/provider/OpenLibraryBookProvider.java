package com.studymate.bookdiscovery.provider;

import com.fasterxml.jackson.databind.JsonNode;
import com.studymate.bookdiscovery.dto.BookDiscoveryItemDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Component
public class OpenLibraryBookProvider implements BookMetadataProvider {

    private static final Logger log = LoggerFactory.getLogger(OpenLibraryBookProvider.class);
    private final RestClient restClient;

    public OpenLibraryBookProvider(RestClient.Builder builder) {
        this.restClient = builder.baseUrl("https://openlibrary.org").build();
    }

    @Override
    public String getProviderCode() {
        return "OPEN_LIBRARY";
    }

    @Override
    public List<BookDiscoveryItemDto> search(String query, int limit) {
        if (query == null || query.isBlank()) {
            return List.of();
        }
        try {
            JsonNode root = restClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/search.json")
                            .queryParam("q", query.trim())
                            .queryParam("limit", limit)
                            .queryParam("fields", "key,title,author_name,publisher,first_publish_year,isbn,cover_i,ebook_access")
                            .build())
                    .retrieve()
                    .body(JsonNode.class);

            if (root == null || !root.has("docs")) {
                return List.of();
            }

            List<BookDiscoveryItemDto> results = new ArrayList<>();
            for (JsonNode doc : root.get("docs")) {
                String key = doc.path("key").asText("");
                String title = doc.path("title").asText("Untitled Book");
                String authors = joinArray(doc.get("author_name"), 3, "Author not listed");
                String publisher = firstItem(doc.get("publisher"), "Open Library Entry");
                Integer year = doc.has("first_publish_year") && doc.get("first_publish_year").isInt()
                        ? doc.get("first_publish_year").asInt()
                        : null;
                String isbn13 = pickIsbn13(doc.get("isbn"));
                String coverUrl = doc.has("cover_i") && doc.get("cover_i").isInt()
                        ? "https://covers.openlibrary.org/b/id/" + doc.get("cover_i").asInt() + "-M.jpg"
                        : null;
                String ebookAccess = doc.path("ebook_access").asText("no_ebook");
                boolean openAccess = "public".equalsIgnoreCase(ebookAccess);
                String previewUrl = key.isBlank() ? "https://openlibrary.org" : "https://openlibrary.org" + key;

                results.add(new BookDiscoveryItemDto(
                        "ol-" + key.replace("/works/", ""),
                        "Open Library (Live)",
                        title,
                        authors,
                        publisher,
                        null,
                        year,
                        isbn13,
                        "Online Textbook Search",
                        coverUrl,
                        previewUrl,
                        openAccess,
                        openAccess ? "Public / Open Library Ebook Access" : "External Library Metadata & Preview",
                        false
                ));
            }
            return results;
        } catch (Exception ex) {
            log.warn("Open Library lookup failed for query '{}': {}", query, ex.getMessage());
            return List.of();
        }
    }

    private String joinArray(JsonNode node, int maxItems, String fallback) {
        if (node == null || !node.isArray() || node.isEmpty()) {
            return fallback;
        }
        List<String> items = new ArrayList<>();
        for (int i = 0; i < Math.min(node.size(), maxItems); i++) {
            items.add(node.get(i).asText());
        }
        return String.join(", ", items);
    }

    private String firstItem(JsonNode node, String fallback) {
        if (node != null && node.isArray() && !node.isEmpty()) {
            return node.get(0).asText();
        }
        return fallback;
    }

    private String pickIsbn13(JsonNode node) {
        if (node == null || !node.isArray() || node.isEmpty()) {
            return null;
        }
        for (JsonNode item : node) {
            String val = item.asText();
            if (val.length() == 13) {
                return val;
            }
        }
        return node.get(0).asText();
    }
}
