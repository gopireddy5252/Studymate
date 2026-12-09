package com.studymate.subject.repository;

import com.studymate.subject.entity.SubjectOffering;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SubjectOfferingRepository extends JpaRepository<SubjectOffering, Long> {

    @Query("""
            SELECT so FROM SubjectOffering so
            JOIN FETCH so.university
            JOIN FETCH so.program
            JOIN FETCH so.branch
            JOIN FETCH so.regulation
            JOIN FETCH so.semester
            JOIN FETCH so.subject
            """)
    List<SubjectOffering> findAllWithHierarchy();
}
