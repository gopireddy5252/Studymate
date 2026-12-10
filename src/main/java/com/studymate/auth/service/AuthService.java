package com.studymate.auth.service;

import com.studymate.auth.dto.AuthResponse;
import com.studymate.auth.dto.LoginRequest;
import com.studymate.auth.dto.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
