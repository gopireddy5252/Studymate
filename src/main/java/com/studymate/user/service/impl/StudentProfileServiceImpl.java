package com.studymate.user.service.impl;

import com.studymate.academic.entity.*;
import com.studymate.academic.repository.*;
import com.studymate.exception.ResourceNotFoundException;
import com.studymate.university.entity.University;
import com.studymate.university.repository.UniversityRepository;
import com.studymate.user.dto.UpdateStudentProfileRequest;
import com.studymate.user.dto.UserProfileDto;
import com.studymate.user.entity.Role;
import com.studymate.user.entity.StudentProfile;
import com.studymate.user.entity.User;
import com.studymate.user.repository.StudentProfileRepository;
import com.studymate.user.repository.UserRepository;
import com.studymate.user.service.StudentProfileService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.Instant;
import java.util.List;

@Service
@Transactional
public class StudentProfileServiceImpl implements StudentProfileService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final UniversityRepository universityRepository;
    private final AcademicProgramRepository academicProgramRepository;
    private final BranchRepository branchRepository;
    private final RegulationRepository regulationRepository;
    private final SemesterRepository semesterRepository;

    public StudentProfileServiceImpl(UserRepository userRepository,
                                     StudentProfileRepository studentProfileRepository,
                                     UniversityRepository universityRepository,
                                     AcademicProgramRepository academicProgramRepository,
                                     BranchRepository branchRepository,
                                     RegulationRepository regulationRepository,
                                     SemesterRepository semesterRepository) {
        this.userRepository = userRepository;
        this.studentProfileRepository = studentProfileRepository;
        this.universityRepository = universityRepository;
        this.academicProgramRepository = academicProgramRepository;
        this.branchRepository = branchRepository;
        this.regulationRepository = regulationRepository;
        this.semesterRepository = semesterRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDto getProfileByEmail(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return toProfileDto(user);
    }

    @Override
    public UserProfileDto updateProfileByEmail(String email, UpdateStudentProfileRequest request) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (StringUtils.hasText(request.fullName())) {
            user.setFullName(request.fullName().trim());
        }
        if (StringUtils.hasText(request.preferredLanguage())) {
            user.setPreferredLanguage(request.preferredLanguage().trim());
        }
        user.setUpdatedAt(Instant.now());
        userRepository.save(user);

        StudentProfile profile = studentProfileRepository.findDetailedByUserId(user.getId())
                .orElseGet(() -> {
                    StudentProfile created = new StudentProfile();
                    created.setUser(user);
                    return created;
                });

        if (StringUtils.hasText(request.preferredLanguage())) {
            profile.setPreferredLanguage(request.preferredLanguage().trim());
        }
        if (request.universityId() != null) {
            University uni = universityRepository.findById(request.universityId())
                    .orElseThrow(() -> new ResourceNotFoundException("University not found"));
            profile.setUniversity(uni);
        }
        if (request.programId() != null) {
            AcademicProgram program = academicProgramRepository.findById(request.programId())
                    .orElseThrow(() -> new ResourceNotFoundException("Program not found"));
            profile.setProgram(program);
        }
        if (request.branchId() != null) {
            Branch branch = branchRepository.findById(request.branchId())
                    .orElseThrow(() -> new ResourceNotFoundException("Branch not found"));
            profile.setBranch(branch);
        }
        if (request.regulationId() != null) {
            Regulation regulation = regulationRepository.findById(request.regulationId())
                    .orElseThrow(() -> new ResourceNotFoundException("Regulation not found"));
            profile.setRegulation(regulation);
        }
        if (request.semesterId() != null) {
            Semester semester = semesterRepository.findById(request.semesterId())
                    .orElseThrow(() -> new ResourceNotFoundException("Semester not found"));
            profile.setSemester(semester);
            profile.setAcademicYear(semester.getAcademicYear());
        }

        profile.setUpdatedAt(Instant.now());
        studentProfileRepository.save(profile);

        return toProfileDto(user);
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDto toProfileDto(User user) {
        StudentProfile profile = studentProfileRepository.findDetailedByUserId(user.getId()).orElse(null);
        List<String> roles = user.getRoles().stream().map(Role::getName).sorted().toList();

        return new UserProfileDto(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                profile != null ? profile.getPreferredLanguage() : user.getPreferredLanguage(),
                roles,
                profile != null && profile.getUniversity() != null ? profile.getUniversity().getId() : null,
                profile != null && profile.getUniversity() != null ? profile.getUniversity().getName() : null,
                profile != null && profile.getUniversity() != null ? profile.getUniversity().getCode() : null,
                profile != null && profile.getProgram() != null ? profile.getProgram().getId() : null,
                profile != null && profile.getProgram() != null ? profile.getProgram().getName() : null,
                profile != null && profile.getBranch() != null ? profile.getBranch().getId() : null,
                profile != null && profile.getBranch() != null ? profile.getBranch().getName() : null,
                profile != null && profile.getRegulation() != null ? profile.getRegulation().getId() : null,
                profile != null && profile.getRegulation() != null ? profile.getRegulation().getCode() : null,
                profile != null && profile.getSemester() != null ? profile.getSemester().getId() : null,
                profile != null && profile.getSemester() != null ? profile.getSemester().getLabel() : null,
                profile != null && profile.getAcademicYear() != null ? profile.getAcademicYear().getLabel() : null
        );
    }
}
