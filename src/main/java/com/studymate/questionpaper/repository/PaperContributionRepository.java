package com.studymate.questionpaper.repository;

import com.studymate.questionpaper.entity.PaperContribution;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PaperContributionRepository extends JpaRepository<PaperContribution, Long> {
    List<PaperContribution> findByContributorIdOrderByCreatedAtDesc(Long contributorId);
}
