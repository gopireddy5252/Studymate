package com.studymate.university.controller;

import com.studymate.common.dto.ApiResponse;
import com.studymate.university.dto.UniversitySummaryDto;
import com.studymate.university.service.UniversityService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/universities")
public class UniversityController {

    private final UniversityService universityService;

    public UniversityController(UniversityService universityService) {
        this.universityService = universityService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<UniversitySummaryDto>>> listUniversities() {
        return ResponseEntity.ok(ApiResponse.ok(universityService.getActiveUniversities()));
    }

    @GetMapping("/{code}")
    public ResponseEntity<ApiResponse<UniversitySummaryDto>> getUniversity(@PathVariable String code) {
        return ResponseEntity.ok(ApiResponse.ok(universityService.getUniversityByCode(code)));
    }
}
