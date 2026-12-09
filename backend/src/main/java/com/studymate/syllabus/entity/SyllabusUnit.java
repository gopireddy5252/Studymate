package com.studymate.syllabus.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "units")
public class SyllabusUnit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "syllabus_version_id", nullable = false)
    private SyllabusVersion syllabusVersion;

    @Column(name = "unit_number", nullable = false)
    private int unitNumber;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String summary;

    public Long getId() { return id; }
    public SyllabusVersion getSyllabusVersion() { return syllabusVersion; }
    public int getUnitNumber() { return unitNumber; }
    public String getTitle() { return title; }
    public String getSummary() { return summary; }
}
