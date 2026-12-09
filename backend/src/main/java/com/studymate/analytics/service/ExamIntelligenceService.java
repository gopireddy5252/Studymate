package com.studymate.analytics.service;

import com.studymate.analytics.dto.ExamProbabilityDto;

public interface ExamIntelligenceService {
    ExamProbabilityDto analyzeSubjectProbability(Long subjectId, Long universityId);
}
