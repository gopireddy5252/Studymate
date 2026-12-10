package com.studymate.university.service.impl;

import com.studymate.academic.repository.AcademicProgramRepository;
import com.studymate.exception.ResourceNotFoundException;
import com.studymate.university.dto.UniversitySummaryDto;
import com.studymate.university.entity.University;
import com.studymate.university.repository.UniversityRepository;
import com.studymate.university.service.UniversityService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class UniversityServiceImpl implements UniversityService {

    private final UniversityRepository universityRepository;
    private final AcademicProgramRepository academicProgramRepository;

    public UniversityServiceImpl(UniversityRepository universityRepository,
                                 AcademicProgramRepository academicProgramRepository) {
        this.universityRepository = universityRepository;
        this.academicProgramRepository = academicProgramRepository;
    }

    @Override
    public List<UniversitySummaryDto> getActiveUniversities() {
        return universityRepository.findByActiveTrueOrderByIdAsc()
                .stream()
                .map(this::toSummaryDto)
                .toList();
    }

    @Override
    public UniversitySummaryDto getUniversityByCode(String code) {
        University university = universityRepository.findByCodeIgnoreCase(code)
                .orElseThrow(() -> new ResourceNotFoundException("University not found: " + code));
        return toSummaryDto(university);
    }

    private UniversitySummaryDto toSummaryDto(University university) {
        long courseCount = academicProgramRepository.countByUniversityIdAndActiveTrue(university.getId());
        return new UniversitySummaryDto(
                university.getId(),
                university.getCode(),
                university.getName(),
                university.getShortName(),
                university.getState(),
                university.getCity(),
                university.getWebsiteUrl(),
                university.getDescription(),
                courseCount,
                university.isVerifiedCoverage()
        );
    }
}
