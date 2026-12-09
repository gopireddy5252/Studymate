package com.studymate.common.controller;

import com.studymate.common.dto.ApiResponse;
import org.springframework.core.env.Environment;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {

    private final Environment environment;

    public HealthController(Environment environment) {
        this.environment = environment;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> health() {
        String[] activeProfiles = environment.getActiveProfiles();
        Map<String, Object> payload = Map.of(
                "service", "studymate-backend",
                "status", "UP",
                "profiles", activeProfiles.length > 0 ? Arrays.asList(activeProfiles) : java.util.List.of("default")
        );
        return ResponseEntity.ok(ApiResponse.ok("StudyMate backend is healthy", payload));
    }
}
