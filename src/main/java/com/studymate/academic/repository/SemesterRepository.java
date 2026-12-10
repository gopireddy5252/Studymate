package com.studymate.academic.repository;

import com.studymate.academic.entity.Semester;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SemesterRepository extends JpaRepository<Semester, Long> {
    List<Semester> findAllByOrderBySemesterNumberAsc();
}
