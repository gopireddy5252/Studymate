package com.studymate.bookdiscovery.service;

import com.studymate.bookdiscovery.dto.BookDiscoveryItemDto;

import java.util.List;

public interface BookDiscoveryService {
    List<BookDiscoveryItemDto> discoverBooks(String query, Long subjectId, boolean includeOnline);
}
