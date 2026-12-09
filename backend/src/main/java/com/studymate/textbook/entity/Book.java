package com.studymate.textbook.entity;

import com.studymate.subject.entity.Subject;
import jakarta.persistence.*;

@Entity
@Table(name = "books")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(length = 255)
    private String subtitle;

    @Column(nullable = false, length = 400)
    private String authors;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "primary_subject_id")
    private Subject primarySubject;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 30)
    private String language = "English";

    @Column(name = "cover_image_url", length = 500)
    private String coverImageUrl;

    @Column(name = "open_access", nullable = false)
    private boolean openAccess;

    @Column(name = "license_name", length = 120)
    private String licenseName;

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getSubtitle() { return subtitle; }
    public String getAuthors() { return authors; }
    public Subject getPrimarySubject() { return primarySubject; }
    public String getDescription() { return description; }
    public String getLanguage() { return language; }
    public String getCoverImageUrl() { return coverImageUrl; }
    public boolean isOpenAccess() { return openAccess; }
    public String getLicenseName() { return licenseName; }
}
