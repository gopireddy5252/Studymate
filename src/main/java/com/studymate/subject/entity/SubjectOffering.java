package com.studymate.subject.entity;

import com.studymate.academic.entity.AcademicProgram;
import com.studymate.academic.entity.Branch;
import com.studymate.academic.entity.Regulation;
import com.studymate.academic.entity.Semester;
import com.studymate.university.entity.University;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "subject_offerings")
public class SubjectOffering {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "university_id", nullable = false)
    private University university;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "program_id", nullable = false)
    private AcademicProgram program;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "branch_id", nullable = false)
    private Branch branch;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "regulation_id", nullable = false)
    private Regulation regulation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "semester_id", nullable = false)
    private Semester semester;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @Column(nullable = false, precision = 4, scale = 1)
    private BigDecimal credits = new BigDecimal("3.0");

    @Column(name = "is_elective", nullable = false)
    private boolean elective;

    public Long getId() { return id; }
    public University getUniversity() { return university; }
    public AcademicProgram getProgram() { return program; }
    public Branch getBranch() { return branch; }
    public Regulation getRegulation() { return regulation; }
    public Semester getSemester() { return semester; }
    public Subject getSubject() { return subject; }
    public BigDecimal getCredits() { return credits; }
    public boolean isElective() { return elective; }
}
