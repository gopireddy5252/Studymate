package com.studymate.syllabus.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "topics")
public class SyllabusTopic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "unit_id", nullable = false)
    private SyllabusUnit unit;

    @Column(nullable = false, length = 220)
    private String title;

    @Column(length = 500)
    private String keywords;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "display_order", nullable = false)
    private int displayOrder = 1;

    public Long getId() { return id; }
    public SyllabusUnit getUnit() { return unit; }
    public String getTitle() { return title; }
    public String getKeywords() { return keywords; }
    public String getDescription() { return description; }
    public int getDisplayOrder() { return displayOrder; }
}
