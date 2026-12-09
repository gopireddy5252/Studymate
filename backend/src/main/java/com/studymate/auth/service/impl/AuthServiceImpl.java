package com.studymate.auth.service.impl;

import com.studymate.auth.dto.AuthResponse;
import com.studymate.auth.dto.LoginRequest;
import com.studymate.auth.dto.RegisterRequest;
import com.studymate.auth.service.AuthService;
import com.studymate.exception.BadRequestException;
import com.studymate.security.JwtTokenProvider;
import com.studymate.user.dto.UpdateStudentProfileRequest;
import com.studymate.user.dto.UserProfileDto;
import com.studymate.user.entity.Role;
import com.studymate.user.entity.StudentProfile;
import com.studymate.user.entity.User;
import com.studymate.user.repository.RoleRepository;
import com.studymate.user.repository.StudentProfileRepository;
import com.studymate.user.repository.UserRepository;
import com.studymate.user.service.StudentProfileService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final StudentProfileService studentProfileService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthServiceImpl(UserRepository userRepository,
                           RoleRepository roleRepository,
                           StudentProfileRepository studentProfileRepository,
                           StudentProfileService studentProfileService,
                           PasswordEncoder passwordEncoder,
                           AuthenticationManager authenticationManager,
                           JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.studentProfileRepository = studentProfileRepository;
        this.studentProfileService = studentProfileService;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new BadRequestException("An account with this email already exists.");
        }

        Role studentRole = roleRepository.findByName("STUDENT")
                .orElseThrow(() -> new IllegalStateException("Default STUDENT role is missing."));

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setPreferredLanguage(StringUtils.hasText(request.preferredLanguage())
                ? request.preferredLanguage().trim()
                : "en");
        user.setRoles(new HashSet<>(Set.of(studentRole)));
        user = userRepository.save(user);

        StudentProfile profile = new StudentProfile();
        profile.setUser(user);
        profile.setPreferredLanguage(user.getPreferredLanguage());
        studentProfileRepository.save(profile);

        UserProfileDto profileDto = studentProfileService.updateProfileByEmail(
                user.getEmail(),
                new UpdateStudentProfileRequest(
                        user.getFullName(),
                        user.getPreferredLanguage(),
                        request.universityId(),
                        request.programId(),
                        request.branchId(),
                        request.regulationId(),
                        request.semesterId()
                )
        );

        String token = jwtTokenProvider.generateToken(user.getEmail(), List.of("ROLE_STUDENT"));
        return new AuthResponse(token, "Bearer", profileDto);
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email().trim().toLowerCase(), request.password())
        );

        String token = jwtTokenProvider.generateToken(authentication);
        UserProfileDto profileDto = studentProfileService.getProfileByEmail(authentication.getName());
        return new AuthResponse(token, "Bearer", profileDto);
    }
}
