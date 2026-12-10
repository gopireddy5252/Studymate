package com.studymate.analytics.controller;

import com.studymate.analytics.dto.ExamProbabilityDto;
import com.studymate.analytics.service.ExamIntelligenceService;
import com.studymate.common.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/analytics")
public class ExamIntelligenceController {

    private final ExamIntelligenceService examIntelligenceService;

    public ExamIntelligenceController(ExamIntelligenceService examIntelligenceService) {
        this.examIntelligenceService = examIntelligenceService;
    }

    @GetMapping("/exam-probability")
    public ResponseEntity<ApiResponse<ExamProbabilityDto>> getExamProbability(
            @RequestParam(defaultValue = "1") Long subjectId,
            @RequestParam(required = false) Long universityId
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                examIntelligenceService.analyzeSubjectProbability(subjectId, universityId)
        ));
    }
}
