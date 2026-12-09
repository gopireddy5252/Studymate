package com.studymate.home.dto;

import com.studymate.university.dto.UniversitySummaryDto;

import java.util.List;

public record HomeSummaryDto(
        List<UniversitySummaryDto> universities,
        List<String> academicLevels,
        List<PaperPreviewCardDto> samplePapers,
        List<BookPreviewCardDto> showcaseBooks,
        PlatformCountsDto counts
) {
    public record PaperPreviewCardDto(
            Long id,
            String universityShortName,
            String course,
            String branch,
            String regulation,
            String semester,
            String subjectName,
            String subjectCode,
            String examinationName,
            int examYear,
            String examType,
            String verificationStatus,
            String permissionStatus,
            boolean sampleDemo,
            boolean downloadPermitted
    ) {}

    public record BookPreviewCardDto(
            Long id,
            String title,
            String authors,
            String publisher,
            String edition,
            String isbn13,
            String subjectName,
            boolean openAccess,
            String licenseName,
            String previewUrl
    ) {}

    public record PlatformCountsDto(
            long universities,
            long subjects,
            long books,
            long samplePapers
    ) {}
}
