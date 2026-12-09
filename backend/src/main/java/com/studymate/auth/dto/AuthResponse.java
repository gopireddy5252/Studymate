package com.studymate.auth.dto;

import com.studymate.user.dto.UserProfileDto;

public record AuthResponse(
        String token,
        String tokenType,
        UserProfileDto user
) {
}
