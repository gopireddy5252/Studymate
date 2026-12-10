package com.studymate.academic.repository;

import com.studymate.academic.entity.Branch;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BranchRepository extends JpaRepository<Branch, Long> {
    List<Branch> findByProgramIdAndActiveTrueOrderByNameAsc(Long programId);
}
