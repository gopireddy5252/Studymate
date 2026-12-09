package com.studymate.academic.dto;

import java.math.BigDecimal;
import java.util.List;

public class CatalogDtos {

    public record ProgramDto(Long id, Long universityId, String code, String name, String level, int durationYears) {}

    public record BranchDto(Long id, Long programId, String code, String name) {}

    public record RegulationDto(Long id, Long universityId, String code, String name, int effectiveFromYear, String description) {}

    public record SemesterDto(Long id, int semesterNumber, String code, String label, String academicYearLabel) {}

    public record SubjectOfferingDto(
            Long offeringId,
            Long subjectId,
            String subjectCode,
            String subjectName,
            String shortName,
            String department,
            BigDecimal credits,
            boolean elective,
            String universityCode,
            String universityName,
            String programLevel,
            String branchCode,
            String regulationCode,
            String semesterCode,
            String semesterLabel
    ) {}

    public record TopicDto(Long id, String title, String keywords, String description, int displayOrder) {}

    public record UnitDto(Long id, int unitNumber, String title, String summary, List<TopicDto> topics) {}

    public record SyllabusDetailDto(
            Long offeringId,
            String subjectCode,
            String subjectName,
            String universityShortName,
            String regulationCode,
            String semesterLabel,
            String versionLabel,
            String verificationStatus,
            List<UnitDto> units
    ) {}
}
