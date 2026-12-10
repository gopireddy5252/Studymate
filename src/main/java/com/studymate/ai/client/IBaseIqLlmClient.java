package com.studymate.ai.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.studymate.ai.dto.AiDtos.AiMessageDto;
import com.studymate.config.AppProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * OpenAI-compatible HTTP client targeting IBaseIQ LLM gateway (/chat/completions).
 */
@Component
public class IBaseIqLlmClient {

    private static final Logger log = LoggerFactory.getLogger(IBaseIqLlmClient.class);
    private static final String DEFAULT_BASE_URL = "https://iq.ibaseit.com/llm/v1";
    private static final String DEFAULT_MODEL = "coder-fast";

    private final RestClient restClient;
    private final AppProperties appProperties;

    public IBaseIqLlmClient(RestClient.Builder builder, AppProperties appProperties) {
        this.appProperties = appProperties;
        int timeoutSeconds = Math.max(appProperties.getAi().getTimeoutSeconds(), 5);
        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout((int) Duration.ofSeconds(10).toMillis());
        requestFactory.setReadTimeout((int) Duration.ofSeconds(timeoutSeconds).toMillis());
        this.restClient = builder.clone()
                .requestFactory(requestFactory)
                .build();
    }

    public boolean isConfigured() {
        var ai = appProperties.getAi();
        return StringUtils.hasText(ai.getApiKey())
                && !"local-fallback".equalsIgnoreCase(ai.getProvider());
    }

    public String getProviderName() {
        String provider = appProperties.getAi().getProvider();
        return StringUtils.hasText(provider) ? provider.trim() : "ibaseiq";
    }

    public String getBaseUrl() {
        String url = appProperties.getAi().getApiUrl();
        return StringUtils.hasText(url) ? url.trim() : DEFAULT_BASE_URL;
    }

    public String getModelName() {
        String model = appProperties.getAi().getModel();
        return StringUtils.hasText(model) ? model.trim() : DEFAULT_MODEL;
    }

    public LlmCompletionResult chatCompletion(List<AiMessageDto> messages, double temperature) {
        if (!isConfigured()) {
            throw new LlmGatewayException("IB_API_KEY / AI_API_KEY is not configured.");
        }

        String endpoint = resolveCompletionsEndpoint(getBaseUrl());
        String model = getModelName();
        String apiKey = appProperties.getAi().getApiKey().trim();

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("model", model);
        body.put("messages", messages.stream()
                .map(m -> Map.of("role", m.role(), "content", m.content()))
                .toList());
        body.put("temperature", temperature);

        try {
            JsonNode response = restClient.post()
                    .uri(endpoint)
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(body)
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null || !response.has("choices") || response.get("choices").isEmpty()) {
                throw new LlmGatewayException("Empty response received from IBaseIQ.");
            }

            JsonNode firstChoice = response.get("choices").get(0);
            String content = firstChoice.path("message").path("content").asText("");
            if (!StringUtils.hasText(content)) {
                content = firstChoice.path("text").asText("");
            }
            if (!StringUtils.hasText(content)) {
                throw new LlmGatewayException("IBaseIQ returned a choice without message content.");
            }

            String resolvedModel = response.path("model").asText(model);
            Integer promptTokens = response.path("usage").hasNonNull("prompt_tokens")
                    ? response.path("usage").get("prompt_tokens").asInt()
                    : null;
            Integer completionTokens = response.path("usage").hasNonNull("completion_tokens")
                    ? response.path("usage").get("completion_tokens").asInt()
                    : null;

            return new LlmCompletionResult(content.trim(), resolvedModel, promptTokens, completionTokens);
        } catch (RestClientResponseException ex) {
            log.warn("IBaseIQ HTTP {} from {}: {}", ex.getStatusCode().value(), endpoint, ex.getStatusText());
            throw new LlmGatewayException("IBaseIQ returned HTTP " + ex.getStatusCode().value()
                    + " (" + ex.getStatusText() + "). Check API key, model name, or VPN/office network access.");
        } catch (LlmGatewayException ex) {
            throw ex;
        } catch (Exception ex) {
            log.warn("IBaseIQ request failed for {}: {}", endpoint, ex.getMessage());
            throw new LlmGatewayException("Unable to reach IBaseIQ at " + endpoint
                    + " (verify office network/VPN connectivity): " + ex.getMessage());
        }
    }

    static String resolveCompletionsEndpoint(String rawBaseUrl) {
        String trimmed = StringUtils.hasText(rawBaseUrl) ? rawBaseUrl.trim() : DEFAULT_BASE_URL;
        while (trimmed.endsWith("/")) {
            trimmed = trimmed.substring(0, trimmed.length() - 1);
        }
        if (trimmed.endsWith("/chat/completions")) {
            return trimmed;
        }
        return trimmed + "/chat/completions";
    }

    public record LlmCompletionResult(
            String content,
            String model,
            Integer promptTokens,
            Integer completionTokens
    ) {}

    public static class LlmGatewayException extends RuntimeException {
        public LlmGatewayException(String message) {
            super(message);
        }
    }
}
