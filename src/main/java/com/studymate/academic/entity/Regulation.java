package com.studymate.academic.entity;

import com.studymate.university.entity.University;
import jakarta.persistence.*;

@Entity
@Table(name = "regulations")
public class Regulation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "university_id", nullable = false)
    private University university;

    @Column(nullable = false, length = 40)
    private String code;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(name = "effective_from_year", nullable = false)
    private int effectiveFromYear;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public University getUniversity() { return university; }
    public String getCode() { return code; }
    public String getName() { return name; }
    public int getEffectiveFromYear() { return effectiveFromYear; }
    public String getDescription() { return description; }
    public boolean isActive() { return active; }
}
