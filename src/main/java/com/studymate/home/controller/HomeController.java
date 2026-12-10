package com.studymate.home.controller;

import com.studymate.common.dto.ApiResponse;
import com.studymate.home.dto.HomeSearchItemDto;
import com.studymate.home.dto.HomeSummaryDto;
import com.studymate.home.service.HomeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/home")
public class HomeController {

    private final HomeService homeService;

    public HomeController(HomeService homeService) {
        this.homeService = homeService;
    }

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<HomeSummaryDto>> summary() {
        return ResponseEntity.ok(ApiResponse.ok(homeService.getHomeSummary()));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<HomeSearchItemDto>>> search(
            @RequestParam(defaultValue = "") String query,
            @RequestParam(defaultValue = "ALL") String category
    ) {
        return ResponseEntity.ok(ApiResponse.ok(homeService.search(query, category)));
    }
}
