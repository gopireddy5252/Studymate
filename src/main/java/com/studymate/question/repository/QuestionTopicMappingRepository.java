package com.studymate.question.repository;

import com.studymate.question.entity.QuestionTopicMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface QuestionTopicMappingRepository extends JpaRepository<QuestionTopicMapping, Long> {

    @Query("""
            SELECT qtm FROM QuestionTopicMapping qtm
            JOIN FETCH qtm.question q
            JOIN FETCH q.questionPaper qp
            JOIN FETCH qtm.topic t
            JOIN FETCH t.unit u
            WHERE qp.id IN :paperIds
            """)
    List<QuestionTopicMapping> findDetailedByPaperIds(@Param("paperIds") List<Long> paperIds);
}
