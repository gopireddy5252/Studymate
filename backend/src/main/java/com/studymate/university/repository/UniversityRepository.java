package com.studymate.university.repository;

import com.studymate.university.entity.University;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UniversityRepository extends JpaRepository<University, Long> {
    List<University> findByActiveTrueOrderByIdAsc();
    Optional<University> findByCodeIgnoreCase(String code);
    List<University> findByNameContainingIgnoreCaseOrShortNameContainingIgnoreCase(String name, String shortName);
}
