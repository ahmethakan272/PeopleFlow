package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.LoginRequestDto;
import org.example.peopleflow.dto.response.LoginResponseDto;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.security.JwtService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final long expiration;

    public AuthService(
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            UserRepository userRepository,
            @Value("${jwt.expiration}") long expiration
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.expiration = expiration;
    }

    public LoginResponseDto login(LoginRequestDto request) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();

        User user = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() ->
                        new IllegalStateException("Authenticated user not found")
                );

        String token = jwtService.generateToken(userDetails, user.getId());

        return new LoginResponseDto(
                token,
                "Bearer",
                expiration
        );
    }
}