package com.studymate.common.dto;

import java.util.List;

/**
 * Standardized pagination wrapper to avoid exposing Spring Page internals directly.
 */
public record PagedResponse<T>(
        List<T> items,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean last
) {
}
