package com.studymate.analytics.dto;

import java.util.List;

public record ExamProbabilityDto(
        Long subjectId,
        String subjectCode,
        String subjectName,
        int papersAnalysed,
        int questionsMapped,
        boolean includesSampleDemoData,
        String disclaimer,
        List<SourcePaperCitation> sourcePapers,
        List<TopicProbabilityItem> topicProbabilities
) {
    public record SourcePaperCitation(
            Long paperId,
            String paperCode,
            String examinationName,
            int examYear,
            boolean sampleDemo
    ) {}

    public record TopicProbabilityItem(
            Long topicId,
            int unitNumber,
            String unitTitle,
            String topicTitle,
            int papersAppearedCount,
            int totalPapersAnalysed,
            double probabilityPercent,
            int totalMarksObserved,
            String revisionPriority,
            List<String> sampleModelQuestions,
            List<Integer> yearsAppeared
    ) {}
}
