package com.studymate.syllabus.repository;

import com.studymate.syllabus.entity.SyllabusTopic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SyllabusTopicRepository extends JpaRepository<SyllabusTopic, Long> {
    List<SyllabusTopic> findByUnitIdInOrderByUnitIdAscDisplayOrderAsc(List<Long> unitIds);
}
