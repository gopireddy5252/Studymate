package com.studymate.academic.service.impl;

import com.studymate.academic.dto.CatalogDtos.*;
import com.studymate.academic.repository.*;
import com.studymate.academic.service.AcademicCatalogService;
import com.studymate.exception.ResourceNotFoundException;
import com.studymate.subject.entity.SubjectOffering;
import com.studymate.subject.repository.SubjectOfferingRepository;
import com.studymate.syllabus.entity.SyllabusTopic;
import com.studymate.syllabus.entity.SyllabusUnit;
import com.studymate.syllabus.entity.SyllabusVersion;
import com.studymate.syllabus.repository.SyllabusTopicRepository;
import com.studymate.syllabus.repository.SyllabusUnitRepository;
import com.studymate.syllabus.repository.SyllabusVersionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class AcademicCatalogServiceImpl implements AcademicCatalogService {

    private final AcademicProgramRepository programRepository;
    private final BranchRepository branchRepository;
    private final RegulationRepository regulationRepository;
    private final SemesterRepository semesterRepository;
    private final SubjectOfferingRepository offeringRepository;
    private final SyllabusVersionRepository syllabusVersionRepository;
    private final SyllabusUnitRepository unitRepository;
    private final SyllabusTopicRepository topicRepository;

    public AcademicCatalogServiceImpl(AcademicProgramRepository programRepository,
                                      BranchRepository branchRepository,
                                      RegulationRepository regulationRepository,
                                      SemesterRepository semesterRepository,
                                      SubjectOfferingRepository offeringRepository,
                                      SyllabusVersionRepository syllabusVersionRepository,
                                      SyllabusUnitRepository unitRepository,
                                      SyllabusTopicRepository topicRepository) {
        this.programRepository = programRepository;
        this.branchRepository = branchRepository;
        this.regulationRepository = regulationRepository;
        this.semesterRepository = semesterRepository;
        this.offeringRepository = offeringRepository;
        this.syllabusVersionRepository = syllabusVersionRepository;
        this.unitRepository = unitRepository;
        this.topicRepository = topicRepository;
    }

    @Override
    public List<ProgramDto> getProgramsByUniversity(Long universityId) {
        return programRepository.findByUniversityIdAndActiveTrueOrderByNameAsc(universityId).stream()
                .map(p -> new ProgramDto(p.getId(), universityId, p.getCode(), p.getName(), p.getLevel(), p.getDurationYears()))
                .toList();
    }

    @Override
    public List<BranchDto> getBranchesByProgram(Long programId) {
        return branchRepository.findByProgramIdAndActiveTrueOrderByNameAsc(programId).stream()
                .map(b -> new BranchDto(b.getId(), programId, b.getCode(), b.getName()))
                .toList();
    }

    @Override
    public List<RegulationDto> getRegulationsByUniversity(Long universityId) {
        return regulationRepository.findByUniversityIdAndActiveTrueOrderByEffectiveFromYearDesc(universityId).stream()
                .map(r -> new RegulationDto(r.getId(), universityId, r.getCode(), r.getName(), r.getEffectiveFromYear(), r.getDescription()))
                .toList();
    }

    @Override
    public List<SemesterDto> getAllSemesters() {
        return semesterRepository.findAllByOrderBySemesterNumberAsc().stream()
                .map(s -> new SemesterDto(
                        s.getId(),
                        s.getSemesterNumber(),
                        s.getCode(),
                        s.getLabel(),
                        s.getAcademicYear() != null ? s.getAcademicYear().getLabel() : ""
                ))
                .toList();
    }

    @Override
    public List<SubjectOfferingDto> findOfferings(Long universityId, Long programId, Long branchId, Long regulationId, Long semesterId) {
        return offeringRepository.findAllWithHierarchy().stream()
                .filter(o -> universityId == null || o.getUniversity().getId().equals(universityId))
                .filter(o -> programId == null || o.getProgram().getId().equals(programId))
                .filter(o -> branchId == null || o.getBranch().getId().equals(branchId))
                .filter(o -> regulationId == null || o.getRegulation().getId().equals(regulationId))
                .filter(o -> semesterId == null || o.getSemester().getId().equals(semesterId))
                .map(o -> new SubjectOfferingDto(
                        o.getId(),
                        o.getSubject().getId(),
                        o.getSubject().getCode(),
                        o.getSubject().getName(),
                        o.getSubject().getShortName(),
                        o.getSubject().getDepartment(),
                        o.getCredits(),
                        o.isElective(),
                        o.getUniversity().getCode(),
                        o.getUniversity().getShortName(),
                        o.getProgram().getLevel(),
                        o.getBranch().getCode(),
                        o.getRegulation().getCode(),
                        o.getSemester().getCode(),
                        o.getSemester().getLabel()
                ))
                .toList();
    }

    @Override
    public SyllabusDetailDto getSyllabusByOffering(Long offeringId) {
        SubjectOffering offering = offeringRepository.findAllWithHierarchy().stream()
                .filter(o -> o.getId().equals(offeringId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Subject offering not found: " + offeringId));

        SyllabusVersion version = syllabusVersionRepository
                .findFirstBySubjectOfferingIdAndCurrentTrueOrderByIdDesc(offeringId)
                .orElse(null);

        if (version == null) {
            return new SyllabusDetailDto(
                    offering.getId(),
                    offering.getSubject().getCode(),
                    offering.getSubject().getName(),
                    offering.getUniversity().getShortName(),
                    offering.getRegulation().getCode(),
                    offering.getSemester().getLabel(),
                    "Pending Syllabus Mapping",
                    "PENDING_VERIFICATION",
                    List.of()
            );
        }

        List<SyllabusUnit> units = unitRepository.findBySyllabusVersionIdOrderByUnitNumberAsc(version.getId());
        List<Long> unitIds = units.stream().map(SyllabusUnit::getId).toList();
        Map<Long, List<TopicDto>> topicsByUnit = unitIds.isEmpty()
                ? Map.of()
                : topicRepository.findByUnitIdInOrderByUnitIdAscDisplayOrderAsc(unitIds).stream()
                .collect(Collectors.groupingBy(
                        t -> t.getUnit().getId(),
                        Collectors.mapping(this::toTopicDto, Collectors.toList())
                ));

        List<UnitDto> unitDtos = units.stream()
                .map(u -> new UnitDto(
                        u.getId(),
                        u.getUnitNumber(),
                        u.getTitle(),
                        u.getSummary(),
                        topicsByUnit.getOrDefault(u.getId(), List.of())
                ))
                .toList();

        return new SyllabusDetailDto(
                offering.getId(),
                offering.getSubject().getCode(),
                offering.getSubject().getName(),
                offering.getUniversity().getShortName(),
                offering.getRegulation().getCode(),
                offering.getSemester().getLabel(),
                version.getVersionLabel(),
                version.getVerificationStatus(),
                unitDtos
        );
    }

    private TopicDto toTopicDto(SyllabusTopic topic) {
        return new TopicDto(
                topic.getId(),
                topic.getTitle(),
                topic.getKeywords(),
                topic.getDescription(),
                topic.getDisplayOrder()
        );
    }
}
