package com.studymate.home.service;

import com.studymate.home.dto.HomeSearchItemDto;
import com.studymate.home.dto.HomeSummaryDto;

import java.util.List;

public interface HomeService {
    HomeSummaryDto getHomeSummary();
    List<HomeSearchItemDto> search(String query, String category);
}
