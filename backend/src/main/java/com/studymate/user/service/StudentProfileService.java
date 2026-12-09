package com.studymate.user.service;

import com.studymate.user.dto.UpdateStudentProfileRequest;
import com.studymate.user.dto.UserProfileDto;
import com.studymate.user.entity.User;

public interface StudentProfileService {
    UserProfileDto getProfileByEmail(String email);
    UserProfileDto updateProfileByEmail(String email, UpdateStudentProfileRequest request);
    UserProfileDto toProfileDto(User user);
}
