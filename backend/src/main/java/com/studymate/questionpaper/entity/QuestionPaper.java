package com.studymate.questionpaper.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "question_papers")
public class QuestionPaper {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "subject_offering_id", nullable = false)
    private Long subjectOfferingId;

    @Column(name = "examination_name", nullable = false, length = 180)
    private String examinationName;

    @Column(name = "exam_type", nullable = false, length = 50)
    private String examType;

    @Column(name = "exam_year", nullable = false)
    private int examYear;

    @Column(name = "exam_month", length = 30)
    private String examMonth;

    @Column(name = "paper_code", length = 60)
    private String paperCode;

    @Column(name = "max_marks", nullable = false)
    private int maxMarks = 75;

    @Column(name = "verification_status", nullable = false, length = 40)
    private String verificationStatus;

    @Column(name = "permission_status", nullable = false, length = 40)
    private String permissionStatus;

    @Column(name = "is_sample_demo", nullable = false)
    private boolean sampleDemo = true;

    public Long getId() { return id; }
    public Long getSubjectOfferingId() { return subjectOfferingId; }
    public String getExaminationName() { return examinationName; }
    public String getExamType() { return examType; }
    public int getExamYear() { return examYear; }
    public String getExamMonth() { return examMonth; }
    public String getPaperCode() { return paperCode; }
    public int getMaxMarks() { return maxMarks; }
    public String getVerificationStatus() { return verificationStatus; }
    public String getPermissionStatus() { return permissionStatus; }
    public boolean isSampleDemo() { return sampleDemo; }
}
