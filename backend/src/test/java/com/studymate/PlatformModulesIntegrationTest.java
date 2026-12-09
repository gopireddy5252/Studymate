package com.studymate;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("dev")
class PlatformModulesIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void registerLoginAndFetchProtectedStudentProfile() throws Exception {
        String registerJson = """
                {
                  "fullName": "Aarav Reddy",
                  "email": "aarav.student@studymate.edu.in",
                  "password": "Password@123",
                  "preferredLanguage": "te",
                  "universityId": 1,
                  "programId": 1,
                  "branchId": 1,
                  "regulationId": 1,
                  "semesterId": 1
                }
                """;

        MvcResult regResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andExpect(jsonPath("$.data.user.universityCode").value("JNTUH"))
                .andReturn();

        JsonNode root = objectMapper.readTree(regResult.getResponse().getContentAsString());
        String token = root.path("data").path("token").asText();

        // Unauthenticated request to protected endpoint must fail
        mockMvc.perform(get("/api/v1/student/profile"))
                .andExpect(status().isForbidden());

        // Authenticated request succeeds
        mockMvc.perform(get("/api/v1/student/profile")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.email").value("aarav.student@studymate.edu.in"))
                .andExpect(jsonPath("$.data.preferredLanguage").value("te"));
    }

    @Test
    void academicCatalogPapersBooksAndExamProbabilityWork() throws Exception {
        mockMvc.perform(get("/api/v1/catalog/offerings").param("universityId", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isNotEmpty());

        mockMvc.perform(get("/api/v1/catalog/offerings/1/syllabus"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.units.length()").value(5));

        mockMvc.perform(get("/api/v1/books").param("includeOnline", "false"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").isNumber());

        mockMvc.perform(get("/api/v1/papers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].sampleDemo").value(true));

        mockMvc.perform(get("/api/v1/papers/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.questions").isNotEmpty());

        mockMvc.perform(get("/api/v1/analytics/exam-probability").param("subjectId", "1").param("universityId", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.papersAnalysed").value(5))
                .andExpect(jsonPath("$.data.includesSampleDemoData").value(true))
                .andExpect(jsonPath("$.data.topicProbabilities").isNotEmpty());
    }
}
