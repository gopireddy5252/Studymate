package com.studymate.questionpaper.dto;

import java.time.Instant;
import java.util.List;

public class PaperDtos {

    public record PaperListItemDto(
            Long id,
            Long subjectId,
            String universityCode,
            String universityShortName,
            String course,
            String branch,
            String regulation,
            String semester,
            String subjectCode,
            String subjectName,
            String examinationName,
            String examType,
            int examYear,
            String examMonth,
            String paperCode,
            int maxMarks,
            String verificationStatus,
            String permissionStatus,
            boolean sampleDemo,
            boolean downloadPermitted,
            int questionCount
    ) {}

    public record PaperQuestionDto(
            Long id,
            String questionNumber,
            String questionText,
            int marks,
            String questionType,
            String difficultyLevel
    ) {}

    public record PaperDetailDto(
            PaperListItemDto summary,
            List<PaperQuestionDto> questions
    ) {}

    public record PaperContributionDto(
            Long id,
            String universityShortName,
            String subjectName,
            String regulationCode,
            int examYear,
            String examType,
            String originalFilename,
            String reviewStatus,
            Instant createdAt
    ) {}
}
