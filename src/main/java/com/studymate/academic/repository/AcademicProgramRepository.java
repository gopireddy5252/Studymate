package com.studymate.academic.repository;

import com.studymate.academic.entity.AcademicProgram;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AcademicProgramRepository extends JpaRepository<AcademicProgram, Long> {
    long countByUniversityIdAndActiveTrue(Long universityId);
    List<AcademicProgram> findByUniversityIdAndActiveTrueOrderByNameAsc(Long universityId);
}
