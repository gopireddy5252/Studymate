package com.studymate.ai.controller;

import com.studymate.ai.dto.AiDtos.*;
import com.studymate.ai.service.AiStudyService;
import com.studymate.common.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
public class AiAssistantController {

    private final AiStudyService aiStudyService;

    public AiAssistantController(AiStudyService aiStudyService) {
        this.aiStudyService = aiStudyService;
    }

    @GetMapping("/status")
    public ResponseEntity<ApiResponse<AiStatusDto>> getStatus() {
        return ResponseEntity.ok(ApiResponse.ok(aiStudyService.getStatus()));
    }

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<AiChatResponse>> chat(@Valid @RequestBody AiChatRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(aiStudyService.chat(request)));
    }

    @PostMapping("/study-guide")
    public ResponseEntity<ApiResponse<AiStudyGuideResponse>> generateStudyGuide(
            @Valid @RequestBody AiStudyGuideRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(aiStudyService.generateStudyGuide(request)));
    }

    @PostMapping("/exam-coach")
    public ResponseEntity<ApiResponse<AiExamCoachResponse>> generateExamCoach(
            @Valid @RequestBody AiExamCoachRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(aiStudyService.generateExamCoach(request)));
    }
}
