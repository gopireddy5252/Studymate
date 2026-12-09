package com.studymate.university.service;

import com.studymate.university.dto.UniversitySummaryDto;

import java.util.List;

public interface UniversityService {
    List<UniversitySummaryDto> getActiveUniversities();
    UniversitySummaryDto getUniversityByCode(String code);
}
