package com.studymate.syllabus.repository;

import com.studymate.syllabus.entity.SyllabusVersion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SyllabusVersionRepository extends JpaRepository<SyllabusVersion, Long> {
    Optional<SyllabusVersion> findFirstBySubjectOfferingIdAndCurrentTrueOrderByIdDesc(Long subjectOfferingId);
}
