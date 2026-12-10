package com.studymate.ai.service;

import com.studymate.ai.dto.AiDtos.*;

public interface AiStudyService {

    AiStatusDto getStatus();

    AiChatResponse chat(AiChatRequest request);

    AiStudyGuideResponse generateStudyGuide(AiStudyGuideRequest request);

    AiExamCoachResponse generateExamCoach(AiExamCoachRequest request);
}
