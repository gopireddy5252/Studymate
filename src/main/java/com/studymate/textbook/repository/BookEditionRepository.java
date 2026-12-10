package com.studymate.textbook.repository;

import com.studymate.textbook.entity.BookEdition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookEditionRepository extends JpaRepository<BookEdition, Long> {

    @Query("""
            SELECT be FROM BookEdition be
            JOIN FETCH be.book b
            LEFT JOIN FETCH b.primarySubject s
            ORDER BY be.id ASC
            """)
    List<BookEdition> findAllWithBookAndSubject();

    @Query("""
            SELECT be FROM BookEdition be
            JOIN FETCH be.book b
            LEFT JOIN FETCH b.primarySubject s
            WHERE LOWER(b.title) LIKE LOWER(CONCAT('%', :query, '%'))
               OR LOWER(b.authors) LIKE LOWER(CONCAT('%', :query, '%'))
               OR LOWER(COALESCE(be.isbn13, '')) LIKE LOWER(CONCAT('%', :query, '%'))
               OR LOWER(COALESCE(be.publisher, '')) LIKE LOWER(CONCAT('%', :query, '%'))
            """)
    List<BookEdition> searchByQuery(@Param("query") String query);
}
