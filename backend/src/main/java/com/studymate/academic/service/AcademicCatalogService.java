package com.studymate.academic.service;

import com.studymate.academic.dto.CatalogDtos.*;

import java.util.List;

public interface AcademicCatalogService {
    List<ProgramDto> getProgramsByUniversity(Long universityId);
    List<BranchDto> getBranchesByProgram(Long programId);
    List<RegulationDto> getRegulationsByUniversity(Long universityId);
    List<SemesterDto> getAllSemesters();
    List<SubjectOfferingDto> findOfferings(Long universityId, Long programId, Long branchId, Long regulationId, Long semesterId);
    SyllabusDetailDto getSyllabusByOffering(Long offeringId);
}
