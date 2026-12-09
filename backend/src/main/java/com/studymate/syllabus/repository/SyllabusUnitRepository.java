package com.studymate.syllabus.repository;

import com.studymate.syllabus.entity.SyllabusUnit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SyllabusUnitRepository extends JpaRepository<SyllabusUnit, Long> {
    List<SyllabusUnit> findBySyllabusVersionIdOrderByUnitNumberAsc(Long syllabusVersionId);
}
