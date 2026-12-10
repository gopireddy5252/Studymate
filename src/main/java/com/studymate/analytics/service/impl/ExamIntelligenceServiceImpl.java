package com.studymate.analytics.service.impl;

import com.studymate.analytics.dto.ExamProbabilityDto;
import com.studymate.analytics.dto.ExamProbabilityDto.SourcePaperCitation;
import com.studymate.analytics.dto.ExamProbabilityDto.TopicProbabilityItem;
import com.studymate.analytics.service.ExamIntelligenceService;
import com.studymate.exception.ResourceNotFoundException;
import com.studymate.question.entity.QuestionTopicMapping;
import com.studymate.question.repository.QuestionTopicMappingRepository;
import com.studymate.questionpaper.entity.QuestionPaper;
import com.studymate.questionpaper.repository.QuestionPaperRepository;
import com.studymate.subject.entity.Subject;
import com.studymate.subject.entity.SubjectOffering;
import com.studymate.subject.repository.SubjectOfferingRepository;
import com.studymate.subject.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class ExamIntelligenceServiceImpl implements ExamIntelligenceService {

    private final SubjectRepository subjectRepository;
    private final SubjectOfferingRepository offeringRepository;
    private final QuestionPaperRepository paperRepository;
    private final QuestionTopicMappingRepository mappingRepository;

    public ExamIntelligenceServiceImpl(SubjectRepository subjectRepository,
                                       SubjectOfferingRepository offeringRepository,
                                       QuestionPaperRepository paperRepository,
                                       QuestionTopicMappingRepository mappingRepository) {
        this.subjectRepository = subjectRepository;
        this.offeringRepository = offeringRepository;
        this.paperRepository = paperRepository;
        this.mappingRepository = mappingRepository;
    }

    @Override
    public ExamProbabilityDto analyzeSubjectProbability(Long subjectId, Long universityId) {
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new ResourceNotFoundException("Subject not found: " + subjectId));

        Map<Long, SubjectOffering> offerings = offeringRepository.findAllWithHierarchy().stream()
                .filter(o -> o.getSubject().getId().equals(subjectId))
                .filter(o -> universityId == null || o.getUniversity().getId().equals(universityId))
                .collect(Collectors.toMap(SubjectOffering::getId, Function.identity()));

        List<QuestionPaper> papers = paperRepository.findAll().stream()
                .filter(p -> offerings.containsKey(p.getSubjectOfferingId()))
                .sorted(Comparator.comparingInt(QuestionPaper::getExamYear).reversed())
                .toList();

        List<SourcePaperCitation> citations = papers.stream()
                .map(p -> new SourcePaperCitation(
                        p.getId(),
                        p.getPaperCode(),
                        p.getExaminationName(),
                        p.getExamYear(),
                        p.isSampleDemo()
                ))
                .toList();

        boolean includesDemo = papers.stream().anyMatch(QuestionPaper::isSampleDemo);

        if (papers.isEmpty()) {
            return new ExamProbabilityDto(
                    subject.getId(),
                    subject.getCode(),
                    subject.getName(),
                    0,
                    0,
                    false,
                    "No indexed papers found yet for this subject/university filter. Upload or add verified papers to generate historical probabilities.",
                    List.of(),
                    List.of()
            );
        }

        List<Long> paperIds = papers.stream().map(QuestionPaper::getId).toList();
        List<QuestionTopicMapping> mappings = mappingRepository.findDetailedByPaperIds(paperIds);

        Map<Long, List<QuestionTopicMapping>> byTopic = mappings.stream()
                .collect(Collectors.groupingBy(m -> m.getTopic().getId()));

        int totalPapers = papers.size();
        List<TopicProbabilityItem> topicItems = new ArrayList<>();

        for (Map.Entry<Long, List<QuestionTopicMapping>> entry : byTopic.entrySet()) {
            List<QuestionTopicMapping> list = entry.getValue();
            var topic = list.get(0).getTopic();
            var unit = topic.getUnit();

            Set<Long> distinctPaperIds = list.stream()
                    .map(m -> m.getQuestion().getQuestionPaper().getId())
                    .collect(Collectors.toSet());

            int appearedCount = distinctPaperIds.size();
            double probabilityPercent = Math.round(((appearedCount * 100.0) / totalPapers) * 10.0) / 10.0;
            int totalMarks = list.stream().mapToInt(m -> m.getQuestion().getMarks()).sum();

            String priority = probabilityPercent >= 60.0
                    ? "HIGH"
                    : (probabilityPercent >= 35.0 ? "MEDIUM" : "LOW");

            List<String> modelQuestions = list.stream()
                    .map(m -> m.getQuestion().getQuestionText())
                    .distinct()
                    .limit(3)
                    .toList();

            List<Integer> yearsAppeared = list.stream()
                    .map(m -> m.getQuestion().getQuestionPaper().getExamYear())
                    .distinct()
                    .sorted(Comparator.reverseOrder())
                    .toList();

            topicItems.add(new TopicProbabilityItem(
                    topic.getId(),
                    unit.getUnitNumber(),
                    unit.getTitle(),
                    topic.getTitle(),
                    appearedCount,
                    totalPapers,
                    probabilityPercent,
                    totalMarks,
                    priority,
                    modelQuestions,
                    yearsAppeared
            ));
        }

        topicItems.sort(Comparator
                .comparingDouble(TopicProbabilityItem::probabilityPercent).reversed()
                .thenComparingInt(TopicProbabilityItem::totalMarksObserved).reversed());

        String disclaimer = includesDemo
                ? "Historical frequency and probability are computed directly from the indexed papers shown below (currently includes DEMO SAMPLE papers). This is a statistical revision aid and does not guarantee exact future examination questions."
                : "Historical frequency and probability are computed from verified papers indexed on StudyMate. This is a statistical revision aid and does not guarantee exact future examination questions.";

        return new ExamProbabilityDto(
                subject.getId(),
                subject.getCode(),
                subject.getName(),
                totalPapers,
                mappings.size(),
                includesDemo,
                disclaimer,
                citations,
                topicItems
        );
    }
}
