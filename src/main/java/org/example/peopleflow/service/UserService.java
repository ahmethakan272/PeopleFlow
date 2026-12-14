package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.dto.request.UserPasswordUpdateRequestDto;
import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.dto.response.UserResponseDto;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.exception.UnauthorizedException;
import org.example.peopleflow.mapper.UserMapper;
import org.example.peopleflow.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Create user
    public UserResponseDto createUser(UserCreateRequestDto dto) {

        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new DuplicateResourceException("Username already exists");
        }

        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Email already exists");
        }

        User user = UserMapper.toEntity(dto);

        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        User savedUser = userRepository.save(user);

        return UserMapper.toResponseDto(savedUser);
    }

    // Get all users
    @Transactional(readOnly = true)
    public List<UserResponseDto> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(UserMapper::toResponseDto)
                .toList();
    }

    // Get user by ID
    @Transactional(readOnly = true)
    public UserResponseDto getUserById(Long id) {

        User user = getUserEntity(id);

        return UserMapper.toResponseDto(user);
    }

    // Get user by username
    @Transactional(readOnly = true)
    public UserResponseDto getUserByUsername(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return UserMapper.toResponseDto(user);
    }

    // Get user by email
    @Transactional(readOnly = true)
    public UserResponseDto getUserByEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return UserMapper.toResponseDto(user);
    }

    // Update user
    public UserResponseDto updateUser(
            Long id,
            UserUpdateRequestDto dto
    ) {
        User user = getUserEntity(id);

        userRepository.findByUsername(dto.getUsername())
                .filter(existingUser -> !existingUser.getId().equals(id))
                .ifPresent(existingUser -> {
                    throw new DuplicateResourceException("Username already exists");
                });

        userRepository.findByEmail(dto.getEmail())
                .filter(existingUser -> !existingUser.getId().equals(id))
                .ifPresent(existingUser -> {
                    throw new DuplicateResourceException("Email already exists");
                });

        UserMapper.updateEntity(dto, user);

        User updatedUser = userRepository.update(user);

        return UserMapper.toResponseDto(updatedUser);
    }

    // Update password
    public void updatePassword(
            Long id,
            UserPasswordUpdateRequestDto dto
    ) {
        User user = getUserEntity(id);

        if (!passwordEncoder.matches(
                dto.getCurrentPassword(),
                user.getPassword()
        )) {
            throw new UnauthorizedException("Current password is incorrect");
        }

        user.setPassword(
                passwordEncoder.encode(dto.getNewPassword())
        );

        userRepository.update(user);
    }

    // Delete user by ID
    public void deleteUserById(Long id) {

        getUserEntity(id);

        userRepository.deleteById(id);
    }

    // Delete user
    public void deleteUser(Long id) {

        User user = getUserEntity(id);

        userRepository.delete(user);
    }

    // Delete all users
    public void deleteAllUsers() {
        userRepository.deleteAll();
    }

    // Check user existence by ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return userRepository.existsById(id);
    }

    // Check user existence by username
    @Transactional(readOnly = true)
    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    // Check user existence by email
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    // Count all users
    @Transactional(readOnly = true)
    public long countUsers() {
        return userRepository.count();
    }

    // Find user entity or throw exception
    private User getUserEntity(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }
}
