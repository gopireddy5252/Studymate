package com.studymate.subject.repository;

import com.studymate.subject.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    List<Subject> findByNameContainingIgnoreCaseOrCodeContainingIgnoreCaseOrShortNameContainingIgnoreCase(
            String name, String code, String shortName);
}
