package com.studymate.academic.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "academic_years")
public class AcademicYear {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "year_number", nullable = false, unique = true)
    private int yearNumber;

    @Column(nullable = false, length = 40)
    private String label;

    public Long getId() { return id; }
    public int getYearNumber() { return yearNumber; }
    public String getLabel() { return label; }
}
