package org.example.peopleflow.controller;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.dto.request.UserPasswordUpdateRequestDto;
import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.dto.response.UserResponseDto;
import org.example.peopleflow.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Kullanıcı oluştur
    @PostMapping
    public ResponseEntity<UserResponseDto> createUser(
            @Valid @RequestBody UserCreateRequestDto dto) {

        UserResponseDto response = userService.createUser(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Tüm kullanıcıları getir
    @GetMapping
    public ResponseEntity<List<UserResponseDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // Kullanıcı adıyla getir
    @GetMapping("/username/{username}")
    public ResponseEntity<UserResponseDto> getUserByUsername(
            @PathVariable String username) {

        return ResponseEntity.ok(userService.getUserByUsername(username));
    }

    // E-posta ile getir
    @GetMapping("/email/{email}")
    public ResponseEntity<UserResponseDto> getUserByEmail(
            @PathVariable String email) {

        return ResponseEntity.ok(userService.getUserByEmail(email));
    }

    // Kullanıcı var mı?
    @GetMapping("/exists/username/{username}")
    public ResponseEntity<Boolean> existsByUsername(
            @PathVariable String username) {

        return ResponseEntity.ok(userService.existsByUsername(username));
    }

    // E-posta kayıtlı mı?
    @GetMapping("/exists/email/{email}")
    public ResponseEntity<Boolean> existsByEmail(
            @PathVariable String email) {

        return ResponseEntity.ok(userService.existsByEmail(email));
    }

    // ID ile kullanıcı var mı?
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.existsById(id));
    }

    // Kullanıcı sayısı
    @GetMapping("/count")
    public ResponseEntity<Long> countUsers() {
        return ResponseEntity.ok(userService.countUsers());
    }

    // ID ile kullanıcı getir
    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDto> getUserById(
            @PathVariable Long id) {

        return ResponseEntity.ok(userService.getUserById(id));
    }

    // Kullanıcı bilgilerini güncelle
    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDto> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserUpdateRequestDto dto) {

        return ResponseEntity.ok(userService.updateUser(id, dto));
    }

    // Kullanıcı şifresini güncelle
    @PutMapping("/{id}/password")
    public ResponseEntity<Void> updatePassword(
            @PathVariable Long id,
            @Valid @RequestBody UserPasswordUpdateRequestDto dto) {

        userService.updatePassword(id, dto);
        return ResponseEntity.noContent().build();
    }

    // Kullanıcı sil
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUserById(id);
        return ResponseEntity.noContent().build();
    }
}