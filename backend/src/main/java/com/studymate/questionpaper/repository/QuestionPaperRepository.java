package com.studymate.questionpaper.repository;

import com.studymate.questionpaper.entity.QuestionPaper;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionPaperRepository extends JpaRepository<QuestionPaper, Long> {
    List<QuestionPaper> findByExaminationNameContainingIgnoreCaseOrPaperCodeContainingIgnoreCase(
            String examinationName, String paperCode);
    List<QuestionPaper> findTop6ByOrderByExamYearDescIdAsc();
}
