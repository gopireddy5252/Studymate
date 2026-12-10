package com.studymate.bookdiscovery.controller;

import com.studymate.bookdiscovery.dto.BookDiscoveryItemDto;
import com.studymate.bookdiscovery.service.BookDiscoveryService;
import com.studymate.common.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/books")
public class BookDiscoveryController {

    private final BookDiscoveryService bookDiscoveryService;

    public BookDiscoveryController(BookDiscoveryService bookDiscoveryService) {
        this.bookDiscoveryService = bookDiscoveryService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<BookDiscoveryItemDto>>> discover(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(defaultValue = "true") boolean includeOnline
    ) {
        return ResponseEntity.ok(ApiResponse.ok(bookDiscoveryService.discoverBooks(query, subjectId, includeOnline)));
    }
}
