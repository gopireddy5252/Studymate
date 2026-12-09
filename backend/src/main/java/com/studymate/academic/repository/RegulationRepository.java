package com.studymate.academic.repository;

import com.studymate.academic.entity.Regulation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RegulationRepository extends JpaRepository<Regulation, Long> {
    List<Regulation> findByUniversityIdAndActiveTrueOrderByEffectiveFromYearDesc(Long universityId);
}
