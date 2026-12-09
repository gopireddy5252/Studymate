package com.studymate.user.dto;

import java.util.List;

public record UserProfileDto(
        Long id,
        String fullName,
        String email,
        String preferredLanguage,
        List<String> roles,
        Long universityId,
        String universityName,
        String universityCode,
        Long programId,
        String programName,
        Long branchId,
        String branchName,
        Long regulationId,
        String regulationCode,
        Long semesterId,
        String semesterLabel,
        String academicYearLabel
) {
}
