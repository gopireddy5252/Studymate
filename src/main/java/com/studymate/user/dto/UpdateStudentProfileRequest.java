package com.studymate.user.dto;

public record UpdateStudentProfileRequest(
        String fullName,
        String preferredLanguage,
        Long universityId,
        Long programId,
        Long branchId,
        Long regulationId,
        Long semesterId
) {
}
