
package org.example.peopleflow.controller;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.dto.request.UserPasswordUpdateRequestDto;
import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.dto.response.UserResponseDto;
import org.example.peopleflow.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // CREATE USER
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PostMapping
    public ResponseEntity<UserResponseDto> createUser(
            @Valid @RequestBody UserCreateRequestDto dto) {

        UserResponseDto response = userService.createUser(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // GET CURRENT LOGGED-IN USER
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/me")
    public ResponseEntity<UserResponseDto> getCurrentUser(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                userService.getUserByUsername(authentication.getName())
        );
    }

    // FIND ALL USERS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping
    public ResponseEntity<List<UserResponseDto>> getAllUsers() {

        return ResponseEntity.ok(userService.getAllUsers());
    }

    // FIND BY USERNAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/username/{username}")
    public ResponseEntity<UserResponseDto> getUserByUsername(
            @PathVariable String username) {

        return ResponseEntity.ok(userService.getUserByUsername(username));
    }

    // FIND BY EMAIL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/email/{email}")
    public ResponseEntity<UserResponseDto> getUserByEmail(
            @PathVariable String email) {

        return ResponseEntity.ok(userService.getUserByEmail(email));
    }

    // EXISTS BY USERNAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/username/{username}")
    public ResponseEntity<Boolean> existsByUsername(
            @PathVariable String username) {

        return ResponseEntity.ok(userService.existsByUsername(username));
    }

    // EXISTS BY EMAIL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/email/{email}")
    public ResponseEntity<Boolean> existsByEmail(
            @PathVariable String email) {

        return ResponseEntity.ok(userService.existsByEmail(email));
    }

    // EXISTS BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(userService.existsById(id));
    }

    // COUNT USERS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countUsers() {

        return ResponseEntity.ok(userService.countUsers());
    }

    // FIND BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDto> getUserById(
            @PathVariable Long id) {

        return ResponseEntity.ok(userService.getUserById(id));
    }

    // UPDATE USER
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDto> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserUpdateRequestDto dto) {

        return ResponseEntity.ok(userService.updateUser(id, dto));
    }

    // UPDATE PASSWORD
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}/password")
    public ResponseEntity<Void> updatePassword(
            @PathVariable Long id,
            @Valid @RequestBody UserPasswordUpdateRequestDto dto) {

        userService.updatePassword(id, dto);

        return ResponseEntity.noContent().build();
    }

    // DELETE USER - ADMIN ONLY
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {

        userService.deleteUserById(id);

        return ResponseEntity.noContent().build();
    }
}
