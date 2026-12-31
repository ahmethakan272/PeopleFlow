
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.dto.request.UserPasswordUpdateRequestDto;
import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.dto.response.UserResponseDto;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        UserService.class,
        UserRepositoryImp.class,
        UserServiceIntegrationTest.TestPasswordConfig.class
})
class UserServiceIntegrationTest {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @TestConfiguration
    static class TestPasswordConfig {

        @Bean
        PasswordEncoder passwordEncoder() {
            return new BCryptPasswordEncoder();
        }
    }

    // CREATE

    @Test
    void createUser_shouldCreateUser() {
        UserResponseDto result = createUser();

        assertNotNull(result.getId());
        assertEquals("testuser", result.getUsername());
        assertEquals("test@example.com", result.getEmail());
        assertTrue(result.isEnabled());
        assertTrue(result.getRoles().contains(RoleName.EMPLOYEE));
    }

    @Test
    void createUser_shouldEncodePassword() {
        UserCreateRequestDto dto = createCreateDto(
                "passworduser",
                "password@example.com"
        );

        UserResponseDto result = userService.createUser(dto);

        User savedUser = userRepository.findById(result.getId())
                .orElseThrow();

        assertNotEquals("Password123", savedUser.getPassword());
        assertTrue(passwordEncoder.matches(
                "Password123",
                savedUser.getPassword()
        ));
    }

    @Test
    void createUser_shouldThrowException_whenUsernameAlreadyExists() {
        createUser();

        UserCreateRequestDto dto = createCreateDto(
                "testuser",
                "another@example.com"
        );

        assertThrows(
                org.example.peopleflow.exception.DuplicateResourceException.class,
                () -> userService.createUser(dto)
        );
    }

    @Test
    void createUser_shouldThrowException_whenEmailAlreadyExists() {
        createUser();

        UserCreateRequestDto dto = createCreateDto(
                "anotheruser",
                "test@example.com"
        );

        assertThrows(
                org.example.peopleflow.exception.DuplicateResourceException.class,
                () -> userService.createUser(dto)
        );
    }

    // GET ALL

    @Test
    void getAllUsers_shouldReturnAllUsers() {
        createUser();
        createUser();

        assertEquals(2, userService.getAllUsers().size());
    }

    // GET BY ID

    @Test
    void getUserById_shouldReturnUser() {
        UserResponseDto created = createUser();

        UserResponseDto result =
                userService.getUserById(created.getId());

        assertEquals(created.getId(), result.getId());
        assertEquals(created.getUsername(), result.getUsername());
    }

    @Test
    void getUserById_shouldThrowException_whenUserDoesNotExist() {
        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.getUserById(999999L)
        );
    }

    // GET BY USERNAME

    @Test
    void getUserByUsername_shouldReturnUser() {
        createUser();

        UserResponseDto result =
                userService.getUserByUsername("testuser");

        assertEquals("testuser", result.getUsername());
    }

    @Test
    void getUserByUsername_shouldThrowException_whenUserDoesNotExist() {
        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.getUserByUsername("unknownuser")
        );
    }

    // GET BY EMAIL

    @Test
    void getUserByEmail_shouldReturnUser() {
        createUser();

        UserResponseDto result =
                userService.getUserByEmail("test@example.com");

        assertEquals("test@example.com", result.getEmail());
    }

    @Test
    void getUserByEmail_shouldThrowException_whenUserDoesNotExist() {
        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.getUserByEmail("unknown@example.com")
        );
    }

    // UPDATE USER

    @Test
    void updateUser_shouldUpdateUser() {
        UserResponseDto created = createUser();

        UserUpdateRequestDto dto = createUpdateDto(
                "updateduser",
                "updated@example.com"
        );

        UserResponseDto result =
                userService.updateUser(created.getId(), dto);

        assertEquals("updateduser", result.getUsername());
        assertEquals("updated@example.com", result.getEmail());
        assertFalse(result.isEnabled());
        assertTrue(result.getRoles().contains(RoleName.HR));
    }

    @Test
    void updateUser_shouldAllowKeepingSameUsernameAndEmail() {
        UserResponseDto created = createUser();

        UserUpdateRequestDto dto = createUpdateDto(
                created.getUsername(),
                created.getEmail()
        );

        UserResponseDto result =
                userService.updateUser(created.getId(), dto);

        assertEquals(created.getUsername(), result.getUsername());
        assertEquals(created.getEmail(), result.getEmail());
    }

    @Test
    void updateUser_shouldThrowException_whenUserDoesNotExist() {
        UserUpdateRequestDto dto = createUpdateDto(
                "updateduser",
                "updated@example.com"
        );

        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.updateUser(999999L, dto)
        );
    }

    @Test
    void updateUser_shouldThrowException_whenUsernameAlreadyExists() {
        UserResponseDto firstUser = createUser();
        UserResponseDto secondUser = createUser();

        UserUpdateRequestDto dto = createUpdateDto(
                firstUser.getUsername(),
                "newemail@example.com"
        );

        assertThrows(
                org.example.peopleflow.exception.DuplicateResourceException.class,
                () -> userService.updateUser(secondUser.getId(), dto)
        );
    }

    @Test
    void updateUser_shouldThrowException_whenEmailAlreadyExists() {
        UserResponseDto firstUser = createUser();
        UserResponseDto secondUser = createUser();

        UserUpdateRequestDto dto = createUpdateDto(
                "newusername",
                firstUser.getEmail()
        );

        assertThrows(
                org.example.peopleflow.exception.DuplicateResourceException.class,
                () -> userService.updateUser(secondUser.getId(), dto)
        );
    }

    // UPDATE PASSWORD

    @Test
    void updatePassword_shouldUpdatePassword() {
        UserResponseDto created = createUser();

        UserPasswordUpdateRequestDto dto =
                createPasswordUpdateDto(
                        "Password123",
                        "NewPassword123"
                );

        userService.updatePassword(created.getId(), dto);

        User updatedUser = userRepository.findById(created.getId())
                .orElseThrow();

        assertTrue(passwordEncoder.matches(
                "NewPassword123",
                updatedUser.getPassword()
        ));
    }

    @Test
    void updatePassword_shouldThrowException_whenCurrentPasswordIsIncorrect() {
        UserResponseDto created = createUser();

        UserPasswordUpdateRequestDto dto =
                createPasswordUpdateDto(
                        "WrongPassword123",
                        "NewPassword123"
                );

        assertThrows(
                org.example.peopleflow.exception.UnauthorizedException.class,
                () -> userService.updatePassword(created.getId(), dto)
        );
    }

    @Test
    void updatePassword_shouldThrowException_whenUserDoesNotExist() {
        UserPasswordUpdateRequestDto dto =
                createPasswordUpdateDto(
                        "Password123",
                        "NewPassword123"
                );

        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.updatePassword(999999L, dto)
        );
    }

    // DELETE BY ID

    @Test
    void deleteUserById_shouldDeleteUser() {
        UserResponseDto created = createUser();

        userService.deleteUserById(created.getId());

        assertFalse(userService.existsById(created.getId()));
    }

    @Test
    void deleteUserById_shouldThrowException_whenUserDoesNotExist() {
        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.deleteUserById(999999L)
        );
    }

    // DELETE USER

    @Test
    void deleteUser_shouldDeleteUser() {
        UserResponseDto created = createUser();

        userService.deleteUser(created.getId());

        assertFalse(userService.existsById(created.getId()));
    }

    @Test
    void deleteUser_shouldThrowException_whenUserDoesNotExist() {
        assertThrows(
                org.example.peopleflow.exception.ResourceNotFoundException.class,
                () -> userService.deleteUser(999999L)
        );
    }

    // DELETE ALL

    @Test
    void deleteAllUsers_shouldDeleteAllUsers() {
        userRepository.save(new User(
                "firstuser",
                "first@example.com",
                "password"
        ));

        userRepository.save(new User(
                "seconduser",
                "second@example.com",
                "password"
        ));

        userService.deleteAllUsers();

        assertEquals(0, userService.countUsers());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrue_whenUserExists() {
        UserResponseDto created = createUser();

        assertTrue(userService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalse_whenUserDoesNotExist() {
        assertFalse(userService.existsById(999999L));
    }

    // EXISTS BY USERNAME

    @Test
    void existsByUsername_shouldReturnTrue_whenUsernameExists() {
        createUser();

        assertTrue(userService.existsByUsername("testuser"));
    }

    @Test
    void existsByUsername_shouldReturnFalse_whenUsernameDoesNotExist() {
        assertFalse(userService.existsByUsername("unknownuser"));
    }

    // EXISTS BY EMAIL

    @Test
    void existsByEmail_shouldReturnTrue_whenEmailExists() {
        createUser();

        assertTrue(userService.existsByEmail("test@example.com"));
    }

    @Test
    void existsByEmail_shouldReturnFalse_whenEmailDoesNotExist() {
        assertFalse(userService.existsByEmail("unknown@example.com"));
    }

    // COUNT

    @Test
    void countUsers_shouldReturnTotalUserCount() {
        createUser();
        createUser();

        assertEquals(2, userService.countUsers());
    }

    // HELPER METHODS

    private UserResponseDto createUser() {
        return userService.createUser(
                createCreateDto(
                        "testuser",
                        "test@example.com"
                )
        );
    }

    private UserCreateRequestDto createCreateDto(
            String username,
            String email
    ) {
        UserCreateRequestDto dto = new UserCreateRequestDto();

        dto.setUsername(username);
        dto.setEmail(email);
        dto.setPassword("Password123");
        dto.setRoles(Set.of(RoleName.EMPLOYEE));
        dto.setEnabled(true);

        return dto;
    }

    private UserUpdateRequestDto createUpdateDto(
            String username,
            String email
    ) {
        UserUpdateRequestDto dto = new UserUpdateRequestDto();

        dto.setUsername(username);
        dto.setEmail(email);
        dto.setRoles(Set.of(RoleName.HR));
        dto.setEnabled(false);

        return dto;
    }

    private UserPasswordUpdateRequestDto createPasswordUpdateDto(
            String currentPassword,
            String newPassword
    ) {
        UserPasswordUpdateRequestDto dto =
                new UserPasswordUpdateRequestDto();

        dto.setCurrentPassword(currentPassword);
        dto.setNewPassword(newPassword);

        return dto;
    }
}
