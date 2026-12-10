package com.studymate.question.entity;

import com.studymate.syllabus.entity.SyllabusTopic;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "question_topic_mappings")
public class QuestionTopicMapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id", nullable = false)
    private SyllabusTopic topic;

    @Column(name = "confidence_score", nullable = false, precision = 4, scale = 2)
    private BigDecimal confidenceScore = BigDecimal.ONE;

    @Column(name = "mapping_source", nullable = false, length = 40)
    private String mappingSource = "DEMO_CURATED";

    @Column(nullable = false)
    private boolean verified;

    public Long getId() { return id; }
    public Question getQuestion() { return question; }
    public SyllabusTopic getTopic() { return topic; }
    public BigDecimal getConfidenceScore() { return confidenceScore; }
    public String getMappingSource() { return mappingSource; }
    public boolean isVerified() { return verified; }
}
