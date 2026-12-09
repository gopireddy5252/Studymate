package com.studymate.academic.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "semesters")
public class Semester {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "academic_year_id", nullable = false)
    private AcademicYear academicYear;

    @Column(name = "semester_number", nullable = false)
    private int semesterNumber;

    @Column(nullable = false, unique = true, length = 20)
    private String code;

    @Column(nullable = false, length = 60)
    private String label;

    public Long getId() { return id; }
    public AcademicYear getAcademicYear() { return academicYear; }
    public int getSemesterNumber() { return semesterNumber; }
    public String getCode() { return code; }
    public String getLabel() { return label; }
}
