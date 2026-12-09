package com.studymate.home.service.impl;

import com.studymate.home.dto.HomeSearchItemDto;
import com.studymate.home.dto.HomeSummaryDto;
import com.studymate.home.service.HomeService;
import com.studymate.questionpaper.entity.QuestionPaper;
import com.studymate.questionpaper.repository.QuestionPaperRepository;
import com.studymate.subject.entity.SubjectOffering;
import com.studymate.subject.repository.SubjectOfferingRepository;
import com.studymate.subject.repository.SubjectRepository;
import com.studymate.textbook.entity.BookEdition;
import com.studymate.textbook.repository.BookEditionRepository;
import com.studymate.university.dto.UniversitySummaryDto;
import com.studymate.university.repository.UniversityRepository;
import com.studymate.university.service.UniversityService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class HomeServiceImpl implements HomeService {

    private static final List<String> ACADEMIC_LEVELS = List.of(
            "B.Tech", "B.Sc", "B.Com", "BBA", "MCA", "MBA", "M.Tech", "Other Courses"
    );

    private final UniversityService universityService;
    private final UniversityRepository universityRepository;
    private final SubjectRepository subjectRepository;
    private final SubjectOfferingRepository subjectOfferingRepository;
    private final BookEditionRepository bookEditionRepository;
    private final QuestionPaperRepository questionPaperRepository;

    public HomeServiceImpl(UniversityService universityService,
                           UniversityRepository universityRepository,
                           SubjectRepository subjectRepository,
                           SubjectOfferingRepository subjectOfferingRepository,
                           BookEditionRepository bookEditionRepository,
                           QuestionPaperRepository questionPaperRepository) {
        this.universityService = universityService;
        this.universityRepository = universityRepository;
        this.subjectRepository = subjectRepository;
        this.subjectOfferingRepository = subjectOfferingRepository;
        this.bookEditionRepository = bookEditionRepository;
        this.questionPaperRepository = questionPaperRepository;
    }

    @Override
    public HomeSummaryDto getHomeSummary() {
        List<UniversitySummaryDto> universities = universityService.getActiveUniversities();

        Map<Long, SubjectOffering> offeringById = subjectOfferingRepository.findAllWithHierarchy()
                .stream()
                .collect(Collectors.toMap(SubjectOffering::getId, Function.identity()));

        List<HomeSummaryDto.PaperPreviewCardDto> samplePapers = questionPaperRepository
                .findTop6ByOrderByExamYearDescIdAsc()
                .stream()
                .map(paper -> toPaperPreview(paper, offeringById.get(paper.getSubjectOfferingId())))
                .toList();

        List<HomeSummaryDto.BookPreviewCardDto> showcaseBooks = bookEditionRepository
                .findAllWithBookAndSubject()
                .stream()
                .limit(4)
                .map(this::toBookPreview)
                .toList();

        HomeSummaryDto.PlatformCountsDto counts = new HomeSummaryDto.PlatformCountsDto(
                universities.size(),
                subjectRepository.count(),
                bookEditionRepository.count(),
                questionPaperRepository.count()
        );

        return new HomeSummaryDto(universities, ACADEMIC_LEVELS, samplePapers, showcaseBooks, counts);
    }

    @Override
    public List<HomeSearchItemDto> search(String query, String category) {
        String trimmed = query == null ? "" : query.trim();
        if (trimmed.isEmpty()) {
            return List.of();
        }
        String normalizedCategory = category == null ? "ALL" : category.trim().toUpperCase();
        List<HomeSearchItemDto> results = new ArrayList<>();

        if ("ALL".equals(normalizedCategory) || "UNIVERSITIES".equals(normalizedCategory)) {
            universityRepository.findByNameContainingIgnoreCaseOrShortNameContainingIgnoreCase(trimmed, trimmed)
                    .forEach(u -> results.add(new HomeSearchItemDto(
                            "Universities",
                            u.getId(),
                            u.getName(),
                            u.getShortName() + " • " + u.getState(),
                            u.isVerifiedCoverage() ? "Verified" : "Reference",
                            "/universities?code=" + u.getCode()
                    )));
        }

        if ("ALL".equals(normalizedCategory) || "SUBJECTS".equals(normalizedCategory)) {
            subjectRepository.findByNameContainingIgnoreCaseOrCodeContainingIgnoreCaseOrShortNameContainingIgnoreCase(
                            trimmed, trimmed, trimmed)
                    .forEach(s -> results.add(new HomeSearchItemDto(
                            "Subjects",
                            s.getId(),
                            s.getName(),
                            s.getCode() + (s.getDepartment() != null ? " • " + s.getDepartment() : ""),
                            s.getShortName() != null ? s.getShortName() : "Subject",
                            "/learning?subjectId=" + s.getId()
                    )));
        }

        if ("ALL".equals(normalizedCategory) || "BOOKS".equals(normalizedCategory)) {
            bookEditionRepository.searchByQuery(trimmed)
                    .forEach(be -> results.add(new HomeSearchItemDto(
                            "Books",
                            be.getBook().getId(),
                            be.getBook().getTitle(),
                            be.getBook().getAuthors() + (be.getIsbn13() != null ? " • ISBN " + be.getIsbn13() : ""),
                            be.getBook().isOpenAccess() ? "Open Access" : "Metadata Only",
                            "/books?q=" + trimmed
                    )));
        }

        if ("ALL".equals(normalizedCategory) || "PAPERS".equals(normalizedCategory)
                || "PREVIOUS PAPERS".equals(normalizedCategory)) {
            questionPaperRepository.findByExaminationNameContainingIgnoreCaseOrPaperCodeContainingIgnoreCase(
                            trimmed, trimmed)
                    .forEach(p -> results.add(new HomeSearchItemDto(
                            "Previous Papers",
                            p.getId(),
                            p.getExaminationName(),
                            p.getExamYear() + " • " + p.getExamType(),
                            p.isSampleDemo() ? "Demo Sample" : p.getVerificationStatus(),
                            "/papers?paperId=" + p.getId()
                    )));
        }

        return results;
    }

    private HomeSummaryDto.PaperPreviewCardDto toPaperPreview(QuestionPaper paper, SubjectOffering offering) {
        String uni = offering != null ? offering.getUniversity().getShortName() : "University";
        String course = offering != null ? offering.getProgram().getLevel() : "B.Tech";
        String branch = offering != null ? offering.getBranch().getCode() : "CSE";
        String regulation = offering != null ? offering.getRegulation().getCode() : "R22";
        String semester = offering != null ? offering.getSemester().getCode() : "1-1";
        String subjectName = offering != null ? offering.getSubject().getName() : "Subject";
        String subjectCode = offering != null ? offering.getSubject().getCode() : "";
        boolean downloadPermitted = "OPEN_ACCESS".equalsIgnoreCase(paper.getPermissionStatus())
                || "AUTHORISED".equalsIgnoreCase(paper.getPermissionStatus());

        return new HomeSummaryDto.PaperPreviewCardDto(
                paper.getId(),
                uni,
                course,
                branch,
                regulation,
                semester,
                subjectName,
                subjectCode,
                paper.getExaminationName(),
                paper.getExamYear(),
                paper.getExamType(),
                paper.getVerificationStatus(),
                paper.getPermissionStatus(),
                paper.isSampleDemo(),
                downloadPermitted
        );
    }

    private HomeSummaryDto.BookPreviewCardDto toBookPreview(BookEdition edition) {
        String subjectName = edition.getBook().getPrimarySubject() != null
                ? edition.getBook().getPrimarySubject().getName()
                : "General Reference";
        return new HomeSummaryDto.BookPreviewCardDto(
                edition.getBook().getId(),
                edition.getBook().getTitle(),
                edition.getBook().getAuthors(),
                edition.getPublisher(),
                edition.getEditionLabel(),
                edition.getIsbn13(),
                subjectName,
                edition.getBook().isOpenAccess(),
                edition.getBook().getLicenseName(),
                edition.getPreviewUrl()
        );
    }
}
