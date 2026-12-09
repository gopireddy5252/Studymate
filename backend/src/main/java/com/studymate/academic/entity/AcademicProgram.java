package com.studymate.academic.entity;

import com.studymate.university.entity.University;
import jakarta.persistence.*;

@Entity
@Table(name = "academic_programs")
public class AcademicProgram {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "university_id")
    private University university;

    @Column(nullable = false, length = 40)
    private String code;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 40)
    private String level;

    @Column(name = "duration_years", nullable = false)
    private int durationYears = 4;

    @Column(nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public University getUniversity() { return university; }
    public void setUniversity(University university) { this.university = university; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }
    public int getDurationYears() { return durationYears; }
    public void setDurationYears(int durationYears) { this.durationYears = durationYears; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
