package com.studymate.bookdiscovery.provider;

import com.studymate.bookdiscovery.dto.BookDiscoveryItemDto;

import java.util.List;

/**
 * Provider-independent interface for external textbook metadata and open-access discovery.
 * Metadata providers never imply unrestricted PDF download rights.
 */
public interface BookMetadataProvider {
    String getProviderCode();
    List<BookDiscoveryItemDto> search(String query, int limit);
}
