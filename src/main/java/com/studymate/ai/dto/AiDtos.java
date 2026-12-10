package com.studymate.ai.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;
import java.util.List;

/**
 * Request and response DTOs for StudyMate's IBaseIQ-powered AI endpoints.
 */
public class AiDtos {

    public record AiStatusDto(
            String provider,
            String baseUrl,
            String model,
            boolean configured,
            String mode,
            List<String> supportedLanguages,
            String setupHint
    ) {}

    public record AiMessageDto(
            @NotBlank(message = "Message role is required")
            String role,
            @NotBlank(message = "Message content is required")
            String content
    ) {}

    public record AiChatRequest(
            String prompt,
            @Valid List<AiMessageDto> messages,
            Long subjectId,
            Long offeringId,
            String topicTitle,
            String language,
            String mode
    ) {}

    public record AiChatResponse(
            String reply,
            String provider,
            String model,
            String language,
            boolean liveAi,
            boolean fallbackUsed,
            String statusNote,
            Integer promptTokens,
            Integer completionTokens,
            Instant generatedAt
    ) {}

    public record AiStudyGuideRequest(
            @NotBlank(message = "Topic title or concept is required")
            String topicTitle,
            String customNotes,
            Long subjectId,
            Long offeringId,
            String language
    ) {}

    public record GlossaryTermDto(
            String term,
            String meaning,
            String nativeMeaning
    ) {}

    public record PracticeQuestionDto(
            String type,
            int marks,
            String question,
            String answerOutline
    ) {}

    public record AiStudyGuideResponse(
            String topicTitle,
            String subjectName,
            String language,
            String simpleExplanation,
            String nativeTranslation,
            List<GlossaryTermDto> glossary,
            List<PracticeQuestionDto> practiceQuestions,
            boolean liveAi,
            boolean fallbackUsed,
            String provider,
            String model,
            String statusNote
    ) {}

    public record AiExamCoachRequest(
            @NotNull(message = "subjectId is required")
            Long subjectId,
            Long universityId,
            String language
    ) {}

    public record AiExamCoachResponse(
            Long subjectId,
            String subjectName,
            String language,
            String revisionStrategy,
            List<String> highYieldFocus,
            String answerWritingTips,
            boolean liveAi,
            boolean fallbackUsed,
            String provider,
            String model,
            String statusNote
    ) {}
}
