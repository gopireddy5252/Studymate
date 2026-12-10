package com.studymate.university.dto;

public record UniversitySummaryDto(
        Long id,
        String code,
        String name,
        String shortName,
        String state,
        String city,
        String websiteUrl,
        String description,
        long courseCount,
        boolean verifiedCoverage
) {
}
