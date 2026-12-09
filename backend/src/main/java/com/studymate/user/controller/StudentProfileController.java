package com.studymate.user.controller;

import com.studymate.common.dto.ApiResponse;
import com.studymate.user.dto.UpdateStudentProfileRequest;
import com.studymate.user.dto.UserProfileDto;
import com.studymate.user.service.StudentProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/student/profile")
public class StudentProfileController {

    private final StudentProfileService studentProfileService;

    public StudentProfileController(StudentProfileService studentProfileService) {
        this.studentProfileService = studentProfileService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<UserProfileDto>> getProfile(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok(studentProfileService.getProfileByEmail(authentication.getName())));
    }

    @PutMapping
    public ResponseEntity<ApiResponse<UserProfileDto>> updateProfile(
            Authentication authentication,
            @RequestBody UpdateStudentProfileRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                "Academic profile updated",
                studentProfileService.updateProfileByEmail(authentication.getName(), request)
        ));
    }
}
