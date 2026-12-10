package com.studymate.questionpaper.controller;

import com.studymate.common.dto.ApiResponse;
import com.studymate.questionpaper.dto.PaperDtos.*;
import com.studymate.questionpaper.service.QuestionPaperService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/papers")
public class QuestionPaperController {

    private final QuestionPaperService questionPaperService;

    public QuestionPaperController(QuestionPaperService questionPaperService) {
        this.questionPaperService = questionPaperService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<PaperListItemDto>>> listPapers(
            @RequestParam(required = false) String universityCode,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) String examType,
            @RequestParam(required = false) String query
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                questionPaperService.searchPapers(universityCode, subjectId, year, examType, query)
        ));
    }

    @GetMapping("/{paperId}")
    public ResponseEntity<ApiResponse<PaperDetailDto>> getPaperDetail(@PathVariable Long paperId) {
        return ResponseEntity.ok(ApiResponse.ok(questionPaperService.getPaperDetail(paperId)));
    }

    @PostMapping(value = "/contributions", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<PaperContributionDto>> contributePaper(
            Authentication authentication,
            @RequestParam Long universityId,
            @RequestParam Long subjectId,
            @RequestParam(required = false) String regulationCode,
            @RequestParam int examYear,
            @RequestParam(defaultValue = "REGULAR") String examType,
            @RequestParam("file") MultipartFile file
    ) {
        PaperContributionDto saved = questionPaperService.submitContribution(
                authentication.getName(), universityId, subjectId, regulationCode, examYear, examType, file
        );
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Contribution submitted for admin verification", saved));
    }

    @GetMapping("/contributions/mine")
    public ResponseEntity<ApiResponse<List<PaperContributionDto>>> myContributions(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok(questionPaperService.getMyContributions(authentication.getName())));
    }
}
