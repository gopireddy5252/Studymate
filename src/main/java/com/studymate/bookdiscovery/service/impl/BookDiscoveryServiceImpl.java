package com.studymate.bookdiscovery.service.impl;

import com.studymate.bookdiscovery.dto.BookDiscoveryItemDto;
import com.studymate.bookdiscovery.provider.BookMetadataProvider;
import com.studymate.bookdiscovery.service.BookDiscoveryService;
import com.studymate.textbook.entity.BookEdition;
import com.studymate.textbook.repository.BookEditionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class BookDiscoveryServiceImpl implements BookDiscoveryService {

    private final BookEditionRepository bookEditionRepository;
    private final List<BookMetadataProvider> externalProviders;

    public BookDiscoveryServiceImpl(BookEditionRepository bookEditionRepository,
                                    List<BookMetadataProvider> externalProviders) {
        this.bookEditionRepository = bookEditionRepository;
        this.externalProviders = externalProviders;
    }

    @Override
    public List<BookDiscoveryItemDto> discoverBooks(String query, Long subjectId, boolean includeOnline) {
        String trimmed = query == null ? "" : query.trim();

        List<BookEdition> localEditions = StringUtils.hasText(trimmed)
                ? bookEditionRepository.searchByQuery(trimmed)
                : bookEditionRepository.findAllWithBookAndSubject();

        List<BookDiscoveryItemDto> results = new ArrayList<>();
        for (BookEdition edition : localEditions) {
            if (subjectId != null && (edition.getBook().getPrimarySubject() == null
                    || !edition.getBook().getPrimarySubject().getId().equals(subjectId))) {
                continue;
            }
            results.add(toDto(edition));
        }

        if (includeOnline) {
            String onlineQuery = StringUtils.hasText(trimmed) ? trimmed : "Engineering Mathematics Data Structures";
            for (BookMetadataProvider provider : externalProviders) {
                results.addAll(provider.search(onlineQuery, 6));
            }
        }

        return results;
    }

    private BookDiscoveryItemDto toDto(BookEdition edition) {
        var book = edition.getBook();
        return new BookDiscoveryItemDto(
                "local-" + book.getId(),
                "StudyMate Syllabus Catalogue",
                book.getTitle(),
                book.getAuthors(),
                edition.getPublisher(),
                edition.getEditionLabel(),
                edition.getPublicationYear(),
                edition.getIsbn13(),
                book.getPrimarySubject() != null ? book.getPrimarySubject().getName() : "General Reference",
                book.getCoverImageUrl(),
                edition.getPreviewUrl(),
                book.isOpenAccess(),
                book.getLicenseName(),
                true
        );
    }
}
