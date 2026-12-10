package com.studymate.syllabus.entity;

import com.studymate.subject.entity.SubjectOffering;
import jakarta.persistence.*;

@Entity
@Table(name = "syllabus_versions")
public class SyllabusVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_offering_id", nullable = false)
    private SubjectOffering subjectOffering;

    @Column(name = "version_label", nullable = false, length = 60)
    private String versionLabel;

    @Column(name = "source_document_url", length = 500)
    private String sourceDocumentUrl;

    @Column(name = "verification_status", nullable = false, length = 40)
    private String verificationStatus = "SAMPLE_DEMO";

    @Column(name = "effective_year")
    private Integer effectiveYear;

    @Column(name = "is_current", nullable = false)
    private boolean current = true;

    public Long getId() { return id; }
    public SubjectOffering getSubjectOffering() { return subjectOffering; }
    public String getVersionLabel() { return versionLabel; }
    public String getSourceDocumentUrl() { return sourceDocumentUrl; }
    public String getVerificationStatus() { return verificationStatus; }
    public Integer getEffectiveYear() { return effectiveYear; }
    public boolean isCurrent() { return current; }
}
