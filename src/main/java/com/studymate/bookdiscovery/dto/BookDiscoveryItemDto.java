package com.studymate.bookdiscovery.dto;

public record BookDiscoveryItemDto(
        String id,
        String sourceProvider,
        String title,
        String authors,
        String publisher,
        String edition,
        Integer publicationYear,
        String isbn13,
        String subjectName,
        String coverImageUrl,
        String previewUrl,
        boolean openAccess,
        String licenseName,
        boolean localCatalogued
) {
}
