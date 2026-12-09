package com.studymate.textbook.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "book_editions")
public class BookEdition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @Column(name = "isbn_10", length = 20)
    private String isbn10;

    @Column(name = "isbn_13", length = 20)
    private String isbn13;

    @Column(length = 180)
    private String publisher;

    @Column(name = "edition_label", length = 80)
    private String editionLabel;

    @Column(name = "publication_year")
    private Integer publicationYear;

    @Column(name = "page_count")
    private Integer pageCount;

    @Column(name = "preview_url", length = 500)
    private String previewUrl;

    public Long getId() { return id; }
    public Book getBook() { return book; }
    public String getIsbn10() { return isbn10; }
    public String getIsbn13() { return isbn13; }
    public String getPublisher() { return publisher; }
    public String getEditionLabel() { return editionLabel; }
    public Integer getPublicationYear() { return publicationYear; }
    public Integer getPageCount() { return pageCount; }
    public String getPreviewUrl() { return previewUrl; }
}
