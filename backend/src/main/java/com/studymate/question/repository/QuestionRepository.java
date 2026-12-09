package com.studymate.question.repository;

import com.studymate.question.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByQuestionPaperIdOrderByIdAsc(Long questionPaperId);
    List<Question> findByQuestionPaperIdIn(List<Long> paperIds);
}
