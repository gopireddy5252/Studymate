package com.studymate.home.dto;

public record HomeSearchItemDto(
        String category,
        Long id,
        String title,
        String subtitle,
        String badge,
        String targetPath
) {
}
