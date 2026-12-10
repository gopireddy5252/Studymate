package com.studymate.academic.controller;

import com.studymate.academic.dto.CatalogDtos.*;
import com.studymate.academic.service.AcademicCatalogService;
import com.studymate.common.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/catalog")
public class AcademicCatalogController {

    private final AcademicCatalogService catalogService;

    public AcademicCatalogController(AcademicCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping("/universities/{universityId}/programs")
    public ResponseEntity<ApiResponse<List<ProgramDto>>> getPrograms(@PathVariable Long universityId) {
        return ResponseEntity.ok(ApiResponse.ok(catalogService.getProgramsByUniversity(universityId)));
    }

    @GetMapping("/programs/{programId}/branches")
    public ResponseEntity<ApiResponse<List<BranchDto>>> getBranches(@PathVariable Long programId) {
        return ResponseEntity.ok(ApiResponse.ok(catalogService.getBranchesByProgram(programId)));
    }

    @GetMapping("/universities/{universityId}/regulations")
    public ResponseEntity<ApiResponse<List<RegulationDto>>> getRegulations(@PathVariable Long universityId) {
        return ResponseEntity.ok(ApiResponse.ok(catalogService.getRegulationsByUniversity(universityId)));
    }

    @GetMapping("/semesters")
    public ResponseEntity<ApiResponse<List<SemesterDto>>> getSemesters() {
        return ResponseEntity.ok(ApiResponse.ok(catalogService.getAllSemesters()));
    }

    @GetMapping("/offerings")
    public ResponseEntity<ApiResponse<List<SubjectOfferingDto>>> getOfferings(
            @RequestParam(required = false) Long universityId,
            @RequestParam(required = false) Long programId,
            @RequestParam(required = false) Long branchId,
            @RequestParam(required = false) Long regulationId,
            @RequestParam(required = false) Long semesterId
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                catalogService.findOfferings(universityId, programId, branchId, regulationId, semesterId)
        ));
    }

    @GetMapping("/offerings/{offeringId}/syllabus")
    public ResponseEntity<ApiResponse<SyllabusDetailDto>> getSyllabus(@PathVariable Long offeringId) {
        return ResponseEntity.ok(ApiResponse.ok(catalogService.getSyllabusByOffering(offeringId)));
    }
}
