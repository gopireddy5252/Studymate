package com.studymate.question.entity;

import com.studymate.questionpaper.entity.QuestionPaper;
import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_paper_id", nullable = false)
    private QuestionPaper questionPaper;

    @Column(name = "question_number", nullable = false, length = 20)
    private String questionNumber;

    @Column(name = "question_text", nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(nullable = false)
    private int marks = 10;

    @Column(name = "question_type", nullable = false, length = 40)
    private String questionType = "LONG_ANSWER";

    @Column(name = "difficulty_level", nullable = false, length = 30)
    private String difficultyLevel = "MEDIUM";

    @Column(name = "bloom_level", length = 40)
    private String bloomLevel;

    public Long getId() { return id; }
    public QuestionPaper getQuestionPaper() { return questionPaper; }
    public String getQuestionNumber() { return questionNumber; }
    public String getQuestionText() { return questionText; }
    public int getMarks() { return marks; }
    public String getQuestionType() { return questionType; }
    public String getDifficultyLevel() { return difficultyLevel; }
    public String getBloomLevel() { return bloomLevel; }
}
