package com.studymate.questionpaper.service.impl;

import com.studymate.config.AppProperties;
import com.studymate.exception.BadRequestException;
import com.studymate.exception.ResourceNotFoundException;
import com.studymate.question.entity.Question;
import com.studymate.question.repository.QuestionRepository;
import com.studymate.questionpaper.dto.PaperDtos.*;
import com.studymate.questionpaper.entity.PaperContribution;
import com.studymate.questionpaper.entity.QuestionPaper;
import com.studymate.questionpaper.repository.PaperContributionRepository;
import com.studymate.questionpaper.repository.QuestionPaperRepository;
import com.studymate.questionpaper.service.QuestionPaperService;
import com.studymate.subject.entity.Subject;
import com.studymate.subject.entity.SubjectOffering;
import com.studymate.subject.repository.SubjectOfferingRepository;
import com.studymate.subject.repository.SubjectRepository;
import com.studymate.university.entity.University;
import com.studymate.university.repository.UniversityRepository;
import com.studymate.user.entity.User;
import com.studymate.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class QuestionPaperServiceImpl implements QuestionPaperService {

    private static final Set<String> ALLOWED_MIME_TYPES = Set.of(
            "application/pdf", "image/png", "image/jpeg"
    );
    private static final long MAX_FILE_BYTES = 15L * 1024L * 1024L;

    private final QuestionPaperRepository paperRepository;
    private final SubjectOfferingRepository offeringRepository;
    private final QuestionRepository questionRepository;
    private final PaperContributionRepository contributionRepository;
    private final UserRepository userRepository;
    private final UniversityRepository universityRepository;
    private final SubjectRepository subjectRepository;
    private final AppProperties appProperties;

    public QuestionPaperServiceImpl(QuestionPaperRepository paperRepository,
                                    SubjectOfferingRepository offeringRepository,
                                    QuestionRepository questionRepository,
                                    PaperContributionRepository contributionRepository,
                                    UserRepository userRepository,
                                    UniversityRepository universityRepository,
                                    SubjectRepository subjectRepository,
                                    AppProperties appProperties) {
        this.paperRepository = paperRepository;
        this.offeringRepository = offeringRepository;
        this.questionRepository = questionRepository;
        this.contributionRepository = contributionRepository;
        this.userRepository = userRepository;
        this.universityRepository = universityRepository;
        this.subjectRepository = subjectRepository;
        this.appProperties = appProperties;
    }

    @Override
    public List<PaperListItemDto> searchPapers(String universityCode, Long subjectId, Integer year, String examType, String query) {
        Map<Long, SubjectOffering> offeringById = offeringRepository.findAllWithHierarchy().stream()
                .collect(Collectors.toMap(SubjectOffering::getId, Function.identity()));

        List<QuestionPaper> allPapers = paperRepository.findAll();
        List<Long> paperIds = allPapers.stream().map(QuestionPaper::getId).toList();
        Map<Long, Long> questionCounts = paperIds.isEmpty()
                ? Map.of()
                : questionRepository.findByQuestionPaperIdIn(paperIds).stream()
                .collect(Collectors.groupingBy(q -> q.getQuestionPaper().getId(), Collectors.counting()));

        String trimmed = query == null ? "" : query.trim().toLowerCase();

        return allPapers.stream()
                .sorted(Comparator.comparingInt(QuestionPaper::getExamYear).reversed().thenComparing(QuestionPaper::getId))
                .filter(p -> {
                    SubjectOffering o = offeringById.get(p.getSubjectOfferingId());
                    if (StringUtils.hasText(universityCode) && (o == null || !o.getUniversity().getCode().equalsIgnoreCase(universityCode))) {
                        return false;
                    }
                    if (subjectId != null && (o == null || !o.getSubject().getId().equals(subjectId))) {
                        return false;
                    }
                    if (year != null && p.getExamYear() != year) {
                        return false;
                    }
                    if (StringUtils.hasText(examType) && !p.getExamType().equalsIgnoreCase(examType)) {
                        return false;
                    }
                    if (!trimmed.isEmpty()) {
                        String haystack = (p.getExaminationName() + " " + p.getPaperCode() + " "
                                + (o != null ? o.getSubject().getName() + " " + o.getSubject().getCode() + " " + o.getUniversity().getShortName() : ""))
                                .toLowerCase();
                        return haystack.contains(trimmed);
                    }
                    return true;
                })
                .map(p -> toListItem(p, offeringById.get(p.getSubjectOfferingId()), questionCounts.getOrDefault(p.getId(), 0L).intValue()))
                .toList();
    }

    @Override
    public PaperDetailDto getPaperDetail(Long paperId) {
        QuestionPaper paper = paperRepository.findById(paperId)
                .orElseThrow(() -> new ResourceNotFoundException("Question paper not found: " + paperId));

        SubjectOffering offering = offeringRepository.findAllWithHierarchy().stream()
                .filter(o -> o.getId().equals(paper.getSubjectOfferingId()))
                .findFirst()
                .orElse(null);

        List<PaperQuestionDto> questions = questionRepository.findByQuestionPaperIdOrderByIdAsc(paperId).stream()
                .map(this::toQuestionDto)
                .toList();

        return new PaperDetailDto(toListItem(paper, offering, questions.size()), questions);
    }

    @Override
    @Transactional
    public PaperContributionDto submitContribution(String userEmail,
                                                     Long universityId,
                                                     Long subjectId,
                                                     String regulationCode,
                                                     int examYear,
                                                     String examType,
                                                     MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select a PDF or image file to upload.");
        }
        if (file.getSize() > MAX_FILE_BYTES) {
            throw new BadRequestException("File exceeds maximum allowed size of 15 MB.");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_MIME_TYPES.contains(contentType.toLowerCase())) {
            throw new BadRequestException("Only PDF, PNG, or JPEG files are allowed.");
        }

        User contributor = userRepository.findByEmailIgnoreCase(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        University university = universityRepository.findById(universityId)
                .orElseThrow(() -> new ResourceNotFoundException("University not found"));
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new ResourceNotFoundException("Subject not found"));

        String safeOriginal = StringUtils.cleanPath(Objects.requireNonNullElse(file.getOriginalFilename(), "paper.pdf"));
        String storageKey = "contributions/" + UUID.randomUUID() + "-" + safeOriginal.replaceAll("[^a-zA-Z0-9._-]", "_");

        try {
            Path root = Path.of(appProperties.getStorage().getLocalRoot()).toAbsolutePath().normalize();
            Path target = root.resolve(storageKey).normalize();
            if (!target.startsWith(root)) {
                throw new BadRequestException("Invalid storage path");
            }
            Files.createDirectories(target.getParent());
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to store contributed paper file", ex);
        }

        PaperContribution contribution = new PaperContribution();
        contribution.setContributor(contributor);
        contribution.setUniversity(university);
        contribution.setSubject(subject);
        contribution.setRegulationCode(regulationCode);
        contribution.setExamYear(examYear);
        contribution.setExamType(StringUtils.hasText(examType) ? examType : "REGULAR");
        contribution.setOriginalFilename(safeOriginal);
        contribution.setStorageKey(storageKey);
        contribution.setMimeType(contentType);
        contribution.setFileSizeBytes(file.getSize());
        contribution.setReviewStatus("PENDING");

        PaperContribution saved = contributionRepository.save(contribution);
        return toContributionDto(saved);
    }

    @Override
    public List<PaperContributionDto> getMyContributions(String userEmail) {
        User user = userRepository.findByEmailIgnoreCase(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return contributionRepository.findByContributorIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(this::toContributionDto)
                .toList();
    }

    private PaperListItemDto toListItem(QuestionPaper paper, SubjectOffering offering, int questionCount) {
        boolean downloadPermitted = "OPEN_ACCESS".equalsIgnoreCase(paper.getPermissionStatus())
                || "AUTHORISED".equalsIgnoreCase(paper.getPermissionStatus());
        return new PaperListItemDto(
                paper.getId(),
                offering != null ? offering.getSubject().getId() : null,
                offering != null ? offering.getUniversity().getCode() : "UNI",
                offering != null ? offering.getUniversity().getShortName() : "University",
                offering != null ? offering.getProgram().getLevel() : "B.Tech",
                offering != null ? offering.getBranch().getCode() : "CSE",
                offering != null ? offering.getRegulation().getCode() : "R22",
                offering != null ? offering.getSemester().getCode() : "1-1",
                offering != null ? offering.getSubject().getCode() : "",
                offering != null ? offering.getSubject().getName() : "Subject",
                paper.getExaminationName(),
                paper.getExamType(),
                paper.getExamYear(),
                paper.getExamMonth(),
                paper.getPaperCode(),
                paper.getMaxMarks(),
                paper.getVerificationStatus(),
                paper.getPermissionStatus(),
                paper.isSampleDemo(),
                downloadPermitted,
                questionCount
        );
    }

    private PaperQuestionDto toQuestionDto(Question q) {
        return new PaperQuestionDto(
                q.getId(),
                q.getQuestionNumber(),
                q.getQuestionText(),
                q.getMarks(),
                q.getQuestionType(),
                q.getDifficultyLevel()
        );
    }

    private PaperContributionDto toContributionDto(PaperContribution c) {
        return new PaperContributionDto(
                c.getId(),
                c.getUniversity().getShortName(),
                c.getSubject().getName(),
                c.getRegulationCode(),
                c.getExamYear(),
                c.getExamType(),
                c.getOriginalFilename(),
                c.getReviewStatus(),
                c.getCreatedAt()
        );
    }
}
