package com.studymate.ai.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.studymate.academic.dto.CatalogDtos.SyllabusDetailDto;
import com.studymate.academic.dto.CatalogDtos.UnitDto;
import com.studymate.academic.service.AcademicCatalogService;
import com.studymate.ai.client.IBaseIqLlmClient;
import com.studymate.ai.client.IBaseIqLlmClient.LlmCompletionResult;
import com.studymate.ai.client.IBaseIqLlmClient.LlmGatewayException;
import com.studymate.ai.dto.AiDtos.*;
import com.studymate.ai.service.AiStudyService;
import com.studymate.analytics.dto.ExamProbabilityDto;
import com.studymate.analytics.dto.ExamProbabilityDto.TopicProbabilityItem;
import com.studymate.analytics.service.ExamIntelligenceService;
import com.studymate.exception.BadRequestException;
import com.studymate.subject.entity.Subject;
import com.studymate.subject.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class AiStudyServiceImpl implements AiStudyService {

    private static final Map<String, String> LANGUAGE_NAMES = Map.of(
            "en", "English",
            "te", "Telugu",
            "hi", "Hindi",
            "ta", "Tamil"
    );

    private final IBaseIqLlmClient llmClient;
    private final AcademicCatalogService catalogService;
    private final SubjectRepository subjectRepository;
    private final ExamIntelligenceService examIntelligenceService;
    private final ObjectMapper objectMapper;

    public AiStudyServiceImpl(IBaseIqLlmClient llmClient,
                              AcademicCatalogService catalogService,
                              SubjectRepository subjectRepository,
                              ExamIntelligenceService examIntelligenceService,
                              ObjectMapper objectMapper) {
        this.llmClient = llmClient;
        this.catalogService = catalogService;
        this.subjectRepository = subjectRepository;
        this.examIntelligenceService = examIntelligenceService;
        this.objectMapper = objectMapper;
    }

    @Override
    public AiStatusDto getStatus() {
        boolean configured = llmClient.isConfigured();
        return new AiStatusDto(
                llmClient.getProviderName(),
                llmClient.getBaseUrl(),
                llmClient.getModelName(),
                configured,
                configured ? "LIVE_IBASEIQ" : "LOCAL_FALLBACK",
                List.of("en", "te", "hi", "ta"),
                configured
                        ? "IBaseIQ API key detected. Live AI responses are active."
                        : "Set IB_API_KEY (or AI_API_KEY) in environment variables or backend/.env and restart the backend to enable live IBaseIQ responses."
        );
    }

    @Override
    public AiChatResponse chat(AiChatRequest request) {
        String langCode = normalizeLanguage(request.language());
        String langName = LANGUAGE_NAMES.get(langCode);
        List<AiMessageDto> conversation = buildConversation(request);
        if (conversation.isEmpty()) {
            throw new BadRequestException("Provide either prompt or non-empty messages.");
        }

        String academicContext = resolveAcademicContext(request.subjectId(), request.offeringId(), request.topicTitle());
        String mode = StringUtils.hasText(request.mode()) ? request.mode().trim().toUpperCase() : "EXPLAIN";

        String systemPrompt = """
                You are StudyMate AI Tutor, a helpful academic assistant for Indian university engineering & degree students (JNTUH, JNTUA, Osmania University, GITAM).
                Respond clearly, concisely, and accurately using structured markdown headings and bullet points where helpful.
                Target student language: %s (%s).
                If the target language is Telugu, Hindi, or Tamil, provide the explanation in clear, natural %s while keeping core technical terms in English in parentheses so students can write university exams confidently.
                Requested study mode: %s.
                %s
                """.formatted(langName, langCode, langName, mode,
                StringUtils.hasText(academicContext) ? "Academic context:\n" + academicContext : "");

        List<AiMessageDto> payloadMessages = new ArrayList<>();
        payloadMessages.add(new AiMessageDto("system", systemPrompt.trim()));
        payloadMessages.addAll(conversation);

        if (!llmClient.isConfigured()) {
            String lastUserMsg = conversation.get(conversation.size() - 1).content();
            return new AiChatResponse(
                    buildChatFallback(lastUserMsg, academicContext, langName, mode),
                    llmClient.getProviderName(),
                    llmClient.getModelName(),
                    langCode,
                    false,
                    true,
                    "IB_API_KEY / AI_API_KEY is not set yet — showing local academic fallback.",
                    null,
                    null,
                    Instant.now()
            );
        }

        try {
            LlmCompletionResult result = llmClient.chatCompletion(payloadMessages, 0.4);
            return new AiChatResponse(
                    result.content(),
                    llmClient.getProviderName(),
                    result.model(),
                    langCode,
                    true,
                    false,
                    "Powered by IBaseIQ (" + result.model() + ")",
                    result.promptTokens(),
                    result.completionTokens(),
                    Instant.now()
            );
        } catch (LlmGatewayException ex) {
            String lastUserMsg = conversation.get(conversation.size() - 1).content();
            return new AiChatResponse(
                    buildChatFallback(lastUserMsg, academicContext, langName, mode),
                    llmClient.getProviderName(),
                    llmClient.getModelName(),
                    langCode,
                    false,
                    true,
                    ex.getMessage(),
                    null,
                    null,
                    Instant.now()
            );
        }
    }

    @Override
    public AiStudyGuideResponse generateStudyGuide(AiStudyGuideRequest request) {
        String langCode = normalizeLanguage(request.language());
        String langName = LANGUAGE_NAMES.get(langCode);
        String subjectName = resolveSubjectName(request.subjectId(), request.offeringId());
        String academicContext = resolveAcademicContext(request.subjectId(), request.offeringId(), request.topicTitle());

        if (!llmClient.isConfigured()) {
            return buildStudyGuideFallback(
                    request.topicTitle(),
                    subjectName,
                    langCode,
                    langName,
                    "IB_API_KEY / AI_API_KEY is not set yet — showing structured local preview."
            );
        }

        String systemPrompt = """
                You are StudyMate AI, generating a multilingual university study guide.
                Return ONLY valid JSON (no markdown fences) with this exact structure:
                {
                  "simpleExplanation": "Clear step-by-step concept explanation in English with exam-ready intuition and formulas/examples.",
                  "nativeTranslation": "Natural, student-friendly explanation in %s (%s) keeping key English technical terms in parentheses.",
                  "glossary": [
                    { "term": "Technical Term", "meaning": "Short English definition", "nativeMeaning": "Meaning in %s" }
                  ],
                  "practiceQuestions": [
                    { "type": "Short Answer", "marks": 2, "question": "...", "answerOutline": "..." },
                    { "type": "Essay / Problem", "marks": 10, "question": "...", "answerOutline": "..." }
                  ]
                }
                Include 3-4 glossary terms and 3 practice questions (mix of 2-mark and 10-mark university style).
                """.formatted(langName, langCode, langName);

        String userPrompt = "Topic: " + request.topicTitle().trim()
                + (StringUtils.hasText(academicContext) ? "\nContext:\n" + academicContext : "")
                + (StringUtils.hasText(request.customNotes()) ? "\nStudent notes / excerpt:\n" + request.customNotes().trim() : "");

        try {
            LlmCompletionResult result = llmClient.chatCompletion(
                    List.of(new AiMessageDto("system", systemPrompt), new AiMessageDto("user", userPrompt)),
                    0.3
            );
            return parseStudyGuideJson(result, request.topicTitle().trim(), subjectName, langCode, langName);
        } catch (LlmGatewayException ex) {
            return buildStudyGuideFallback(request.topicTitle(), subjectName, langCode, langName, ex.getMessage());
        }
    }

    @Override
    public AiExamCoachResponse generateExamCoach(AiExamCoachRequest request) {
        String langCode = normalizeLanguage(request.language());
        String langName = LANGUAGE_NAMES.get(langCode);
        ExamProbabilityDto stats = examIntelligenceService.analyzeSubjectProbability(
                request.subjectId(),
                request.universityId()
        );

        String topTopicsSummary = stats.topicProbabilities().stream()
                .limit(6)
                .map(t -> "- Unit %d (%s) • %s: %.1f%% appearance (%d/%d papers), %d marks, priority %s"
                        .formatted(t.unitNumber(), t.unitTitle(), t.topicTitle(),
                                t.probabilityPercent(), t.papersAppearedCount(), t.totalPapersAnalysed(),
                                t.totalMarksObserved(), t.revisionPriority()))
                .collect(Collectors.joining("\n"));

        if (!llmClient.isConfigured()) {
            return buildExamCoachFallback(stats, langCode, langName,
                    "IB_API_KEY / AI_API_KEY is not set yet — showing local statistical revision plan.");
        }

        String systemPrompt = """
                You are StudyMate AI Exam Coach. Based ONLY on the verified historical paper statistics provided, create a practical exam revision plan.
                Do NOT invent guarantees about future exam questions; frame guidance around historical frequency and marks weightage.
                Write in %s (%s), keeping key technical terms in English in parentheses when not English.
                Return ONLY valid JSON (no markdown fences):
                {
                  "revisionStrategy": "2-3 concise paragraphs summarizing how to prioritize units and marks.",
                  "highYieldFocus": ["bullet 1", "bullet 2", "bullet 3", "bullet 4"],
                  "answerWritingTips": "Practical tips for scoring full marks in 2-mark and 10-mark university answers."
                }
                """.formatted(langName, langCode);

        String userPrompt = "Subject: %s (%s)\nPapers Analysed: %d\nMapped Questions: %d\nTop Historical Topics:\n%s"
                .formatted(stats.subjectName(), stats.subjectCode(), stats.papersAnalysed(),
                        stats.questionsMapped(),
                        StringUtils.hasText(topTopicsSummary) ? topTopicsSummary : "No indexed papers yet; provide general syllabus mastery advice.");

        try {
            LlmCompletionResult result = llmClient.chatCompletion(
                    List.of(new AiMessageDto("system", systemPrompt), new AiMessageDto("user", userPrompt)),
                    0.35
            );
            return parseExamCoachJson(result, stats, langCode);
        } catch (LlmGatewayException ex) {
            return buildExamCoachFallback(stats, langCode, langName, ex.getMessage());
        }
    }

    private AiStudyGuideResponse parseStudyGuideJson(LlmCompletionResult result,
                                                     String topicTitle,
                                                     String subjectName,
                                                     String langCode,
                                                     String langName) {
        String raw = stripCodeFence(result.content());
        try {
            JsonNode root = objectMapper.readTree(raw);
            String simple = root.path("simpleExplanation").asText("").trim();
            String nativeText = root.path("nativeTranslation").asText("").trim();

            List<GlossaryTermDto> glossary = new ArrayList<>();
            if (root.has("glossary") && root.get("glossary").isArray()) {
                for (JsonNode g : root.get("glossary")) {
                    glossary.add(new GlossaryTermDto(
                            g.path("term").asText(""),
                            g.path("meaning").asText(""),
                            g.path("nativeMeaning").asText("")
                    ));
                }
            }

            List<PracticeQuestionDto> questions = new ArrayList<>();
            if (root.has("practiceQuestions") && root.get("practiceQuestions").isArray()) {
                for (JsonNode q : root.get("practiceQuestions")) {
                    questions.add(new PracticeQuestionDto(
                            q.path("type").asText("Practice"),
                            q.path("marks").asInt(5),
                            q.path("question").asText(""),
                            q.path("answerOutline").asText("")
                    ));
                }
            }

            if (!StringUtils.hasText(simple)) {
                simple = result.content();
            }
            if (!StringUtils.hasText(nativeText)) {
                nativeText = simple;
            }

            return new AiStudyGuideResponse(
                    topicTitle,
                    subjectName,
                    langCode,
                    simple,
                    nativeText,
                    glossary,
                    questions,
                    true,
                    false,
                    llmClient.getProviderName(),
                    result.model(),
                    "Generated live via IBaseIQ (" + result.model() + ")"
            );
        } catch (Exception ignored) {
            return new AiStudyGuideResponse(
                    topicTitle,
                    subjectName,
                    langCode,
                    result.content(),
                    "Translation rendered inline above (" + langName + ").",
                    List.of(),
                    List.of(),
                    true,
                    false,
                    llmClient.getProviderName(),
                    result.model(),
                    "Generated live via IBaseIQ (" + result.model() + ")"
            );
        }
    }

    private AiExamCoachResponse parseExamCoachJson(LlmCompletionResult result,
                                                   ExamProbabilityDto stats,
                                                   String langCode) {
        String raw = stripCodeFence(result.content());
        try {
            JsonNode root = objectMapper.readTree(raw);
            String strategy = root.path("revisionStrategy").asText("").trim();
            List<String> focus = new ArrayList<>();
            if (root.has("highYieldFocus") && root.get("highYieldFocus").isArray()) {
                for (JsonNode item : root.get("highYieldFocus")) {
                    if (StringUtils.hasText(item.asText())) {
                        focus.add(item.asText().trim());
                    }
                }
            }
            String tips = root.path("answerWritingTips").asText("").trim();
            return new AiExamCoachResponse(
                    stats.subjectId(),
                    stats.subjectName(),
                    langCode,
                    StringUtils.hasText(strategy) ? strategy : result.content(),
                    focus,
                    tips,
                    true,
                    false,
                    llmClient.getProviderName(),
                    result.model(),
                    "Generated live via IBaseIQ (" + result.model() + ")"
            );
        } catch (Exception ignored) {
            return new AiExamCoachResponse(
                    stats.subjectId(),
                    stats.subjectName(),
                    langCode,
                    result.content(),
                    List.of(),
                    "",
                    true,
                    false,
                    llmClient.getProviderName(),
                    result.model(),
                    "Generated live via IBaseIQ (" + result.model() + ")"
            );
        }
    }

    private List<AiMessageDto> buildConversation(AiChatRequest request) {
        List<AiMessageDto> list = new ArrayList<>();
        if (request.messages() != null) {
            for (AiMessageDto msg : request.messages()) {
                if (msg != null && StringUtils.hasText(msg.content())) {
                    String role = switch (msg.role().trim().toLowerCase()) {
                        case "assistant", "system" -> msg.role().trim().toLowerCase();
                        default -> "user";
                    };
                    list.add(new AiMessageDto(role, msg.content().trim()));
                }
            }
        }
        if (StringUtils.hasText(request.prompt())) {
            list.add(new AiMessageDto("user", request.prompt().trim()));
        }
        return list;
    }

    private String resolveSubjectName(Long subjectId, Long offeringId) {
        if (offeringId != null) {
            try {
                SyllabusDetailDto syllabus = catalogService.getSyllabusByOffering(offeringId);
                return syllabus.subjectCode() + " - " + syllabus.subjectName();
            } catch (Exception ignored) {
            }
        }
        if (subjectId != null) {
            return subjectRepository.findById(subjectId)
                    .map(s -> s.getCode() + " - " + s.getName())
                    .orElse("Selected Subject");
        }
        return "General Academic Study";
    }

    private String resolveAcademicContext(Long subjectId, Long offeringId, String topicTitle) {
        StringBuilder sb = new StringBuilder();
        if (offeringId != null) {
            try {
                SyllabusDetailDto syllabus = catalogService.getSyllabusByOffering(offeringId);
                sb.append("Subject: ").append(syllabus.subjectCode()).append(" - ").append(syllabus.subjectName())
                        .append(" (").append(syllabus.universityShortName()).append(" ")
                        .append(syllabus.regulationCode()).append(", ").append(syllabus.semesterLabel()).append(")\n");
                for (UnitDto unit : syllabus.units()) {
                    sb.append("Unit ").append(unit.unitNumber()).append(": ").append(unit.title());
                    if (unit.topics() != null && !unit.topics().isEmpty()) {
                        String topicList = unit.topics().stream()
                                .map(t -> t.title())
                                .limit(5)
                                .collect(Collectors.joining(", "));
                        sb.append(" [").append(topicList).append("]");
                    }
                    sb.append("\n");
                }
            } catch (Exception ignored) {
            }
        } else if (subjectId != null) {
            subjectRepository.findById(subjectId).ifPresent(Subject ->
                    sb.append("Subject: ").append(Subject.getCode()).append(" - ").append(Subject.getName()).append("\n")
            );
        }
        if (StringUtils.hasText(topicTitle)) {
            sb.append("Focus Topic: ").append(topicTitle.trim()).append("\n");
        }
        return sb.toString().trim();
    }

    private String normalizeLanguage(String language) {
        if (!StringUtils.hasText(language)) {
            return "en";
        }
        String code = language.trim().toLowerCase();
        return LANGUAGE_NAMES.containsKey(code) ? code : "en";
    }

    private String stripCodeFence(String raw) {
        String trimmed = raw == null ? "" : raw.trim();
        if (trimmed.startsWith("```")) {
            int firstNewline = trimmed.indexOf('\n');
            if (firstNewline > 0) {
                trimmed = trimmed.substring(firstNewline + 1);
            }
            if (trimmed.endsWith("```")) {
                trimmed = trimmed.substring(0, trimmed.length() - 3);
            }
        }
        return trimmed.trim();
    }

    private String buildChatFallback(String userPrompt, String academicContext, String langName, String mode) {
        return """
                ### StudyMate Local Preview (%s • %s)
                **Your Question:** %s

                %s**Next Steps to Activate Live IBaseIQ AI:**
                1. Set `IB_API_KEY` (or `AI_API_KEY`) in your environment or `backend/.env`.
                2. Ensure this machine is connected to the office network or VPN for `https://iq.ibaseit.com/llm/v1`.
                3. Restart the backend service and resend your question for a full %s explanation.
                """.formatted(
                mode,
                langName,
                userPrompt,
                StringUtils.hasText(academicContext) ? "**Syllabus Context Detected:**\n" + academicContext + "\n\n" : "",
                langName
        ).trim();
    }

    private AiStudyGuideResponse buildStudyGuideFallback(String topicTitle,
                                                         String subjectName,
                                                         String langCode,
                                                         String langName,
                                                         String statusNote) {
        return new AiStudyGuideResponse(
                topicTitle,
                subjectName,
                langCode,
                "Concept Overview for '" + topicTitle + "' (" + subjectName + "): "
                        + "Break the topic into definition, core theorem/algorithm, step-by-step worked example, and boundary conditions. "
                        + "Once IB_API_KEY is configured and IBaseIQ is reachable, this panel generates full tailored explanations.",
                "Local preview mode active. Configure IB_API_KEY to generate full " + langName + " translations and bilingual textbook explanations via IBaseIQ.",
                List.of(
                        new GlossaryTermDto(topicTitle, "Core syllabus concept under " + subjectName, langName + " translation available with live IBaseIQ"),
                        new GlossaryTermDto("Exam Weightage", "Frequency of appearance across previous university papers", "Check AI Exam Intelligence for paper stats")
                ),
                List.of(
                        new PracticeQuestionDto("Short Answer", 2, "Define " + topicTitle + " and state one key property or application.", "State formal definition + 1 concise formula or example."),
                        new PracticeQuestionDto("Essay / Problem", 10, "Explain " + topicTitle + " with a detailed derivation or step-by-step problem from " + subjectName + ".", "Cover theory, steps, diagram/equations, and final conclusion.")
                ),
                false,
                true,
                llmClient.getProviderName(),
                llmClient.getModelName(),
                statusNote
        );
    }

    private AiExamCoachResponse buildExamCoachFallback(ExamProbabilityDto stats,
                                                       String langCode,
                                                       String langName,
                                                       String statusNote) {
        List<String> highYield = stats.topicProbabilities().stream()
                .limit(4)
                .map(TopicProbabilityItem::topicTitle)
                .toList();

        String strategy = stats.papersAnalysed() > 0
                ? "Based on %d indexed paper(s) for %s, start revision with HIGH priority topics (%s) before moving to medium-frequency units. Configure IB_API_KEY to unlock personalized %s coaching from IBaseIQ."
                        .formatted(stats.papersAnalysed(), stats.subjectName(),
                                highYield.isEmpty() ? "top syllabus units" : String.join(", ", highYield), langName)
                : "No indexed papers were found for this filter yet. Start with Unit 1 & Unit 2 core definitions and configure IB_API_KEY for live IBaseIQ coaching.";

        return new AiExamCoachResponse(
                stats.subjectId(),
                stats.subjectName(),
                langCode,
                strategy,
                highYield,
                "Write definitions cleanly in 2-mark questions; include step-by-step derivations, neat diagrams, and boxed final answers in 10-mark questions.",
                false,
                true,
                llmClient.getProviderName(),
                llmClient.getModelName(),
                statusNote
        );
    }
}
