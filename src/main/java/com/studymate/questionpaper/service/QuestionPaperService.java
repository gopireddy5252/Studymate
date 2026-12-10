package com.studymate.questionpaper.service;

import com.studymate.questionpaper.dto.PaperDtos.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface QuestionPaperService {
    List<PaperListItemDto> searchPapers(String universityCode, Long subjectId, Integer year, String examType, String query);
    PaperDetailDto getPaperDetail(Long paperId);
    PaperContributionDto submitContribution(String userEmail, Long universityId, Long subjectId, String regulationCode, int examYear, String examType, MultipartFile file);
    List<PaperContributionDto> getMyContributions(String userEmail);
}
