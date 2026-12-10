package com.studymate;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.studymate.ai.client.IBaseIqLlmClient;
import com.studymate.ai.dto.AiDtos.AiMessageDto;
import com.studymate.config.AppProperties;
import com.studymate.security.JwtTokenProvider;
import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.client.RestClient;

import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("dev")
class AiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void staleJwtForUnknownUserDoesNotCrashPublicOrProtectedRoutes() throws Exception {
        String staleToken = jwtTokenProvider.generateToken("missing.user@studymate.edu.in", List.of("ROLE_STUDENT"));

        mockMvc.perform(get("/api/v1/ai/status")
                        .header("Authorization", "Bearer " + staleToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        mockMvc.perform(get("/api/v1/student/profile")
                        .header("Authorization", "Bearer " + staleToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void aiEndpointsWorkInFallbackModeWhenApiKeyUnset() throws Exception {
        mockMvc.perform(get("/api/v1/ai/status"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.provider").value("ibaseiq"))
                .andExpect(jsonPath("$.data.baseUrl").value("https://iq.ibaseit.com/llm/v1"))
                .andExpect(jsonPath("$.data.model").value("coder-fast"));

        mockMvc.perform(post("/api/v1/ai/chat")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "prompt": "Explain Eigenvalues simply",
                                  "offeringId": 1,
                                  "language": "te",
                                  "mode": "EXPLAIN"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.language").value("te"))
                .andExpect(jsonPath("$.data.reply").isNotEmpty());

        mockMvc.perform(post("/api/v1/ai/study-guide")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "topicTitle": "Cayley-Hamilton Theorem",
                                  "offeringId": 1,
                                  "language": "te"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.topicTitle").value("Cayley-Hamilton Theorem"))
                .andExpect(jsonPath("$.data.practiceQuestions").isNotEmpty());

        mockMvc.perform(post("/api/v1/ai/exam-coach")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "subjectId": 1,
                                  "universityId": 1,
                                  "language": "en"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.subjectId").value(1))
                .andExpect(jsonPath("$.data.highYieldFocus").isNotEmpty());
    }

    @Test
    void iBaseIqClientSendsBearerAuthAndOpenAiCompatiblePayload() throws Exception {
        AtomicReference<String> capturedAuth = new AtomicReference<>();
        AtomicReference<String> capturedPath = new AtomicReference<>();
        AtomicReference<String> capturedBody = new AtomicReference<>();

        HttpServer server = HttpServer.create(new InetSocketAddress(0), 0);
        server.createContext("/llm/v1/chat/completions", exchange -> {
            capturedAuth.set(exchange.getRequestHeaders().getFirst("Authorization"));
            capturedPath.set(exchange.getRequestURI().getPath());
            capturedBody.set(new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8));

            String json = """
                    {
                      "id": "chatcmpl-test",
                      "model": "coder-fast",
                      "choices": [
                        {
                          "index": 0,
                          "message": { "role": "assistant", "content": "Hello from IBaseIQ!" }
                        }
                      ],
                      "usage": { "prompt_tokens": 12, "completion_tokens": 5 }
                    }
                    """;
            byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, bytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(bytes);
            }
        });
        server.start();

        try {
            AppProperties props = new AppProperties();
            props.getAi().setProvider("ibaseiq");
            props.getAi().setApiKey("sk-test-12345");
            props.getAi().setApiUrl("http://localhost:" + server.getAddress().getPort() + "/llm/v1");
            props.getAi().setModel("coder-fast");

            IBaseIqLlmClient client = new IBaseIqLlmClient(RestClient.builder(), props);
            assertThat(client.isConfigured()).isTrue();

            var result = client.chatCompletion(List.of(new AiMessageDto("user", "Hello")), 0.2);

            assertThat(result.content()).isEqualTo("Hello from IBaseIQ!");
            assertThat(result.model()).isEqualTo("coder-fast");
            assertThat(result.promptTokens()).isEqualTo(12);
            assertThat(result.completionTokens()).isEqualTo(5);
            assertThat(capturedAuth.get()).isEqualTo("Bearer sk-test-12345");
            assertThat(capturedPath.get()).isEqualTo("/llm/v1/chat/completions");

            JsonNode sent = objectMapper.readTree(capturedBody.get());
            assertThat(sent.path("model").asText()).isEqualTo("coder-fast");
            assertThat(sent.path("messages").get(0).path("content").asText()).isEqualTo("Hello");
        } finally {
            server.stop(0);
        }
    }
}
