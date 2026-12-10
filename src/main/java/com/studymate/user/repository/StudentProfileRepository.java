package com.studymate.user.repository;

import com.studymate.user.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {

    @Query("""
            SELECT sp FROM StudentProfile sp
            JOIN FETCH sp.user u
            LEFT JOIN FETCH sp.university
            LEFT JOIN FETCH sp.program
            LEFT JOIN FETCH sp.branch
            LEFT JOIN FETCH sp.regulation
            LEFT JOIN FETCH sp.academicYear
            LEFT JOIN FETCH sp.semester
            WHERE u.id = :userId
            """)
    Optional<StudentProfile> findDetailedByUserId(@Param("userId") Long userId);
}
