
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.LoginRequestDto;
import org.example.peopleflow.dto.response.LoginResponseDto;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.security.CustomUserDetailsService;
import org.example.peopleflow.security.JwtService;
import org.example.peopleflow.service.AuthService;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.TestPropertySource;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@TestPropertySource(properties = { // yaml yerine burdan alır token bilgilerinini
        "jwt.secret=MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=",
        "jwt.expiration=3600000"
})
@Import({
        AuthService.class,
        JwtService.class,
        UserRepositoryImp.class,
        CustomUserDetailsService.class,
        AuthServiceIntegrationTest.TestSecurityConfig.class
})
class AuthServiceIntegrationTest {

    @Autowired
    private AuthService authService;

    @Autowired
    private UserRepositoryImp userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void login_shouldReturnTokenWhenCredentialsAreCorrect() {

        User user = createUser("ahmet", "ahmet@test.com", "123456");

        LoginRequestDto request = createLoginRequest("ahmet", "123456");

        LoginResponseDto response = authService.login(request);

        assertNotNull(response.getToken());
        assertFalse(response.getToken().isBlank());
        assertEquals("Bearer", response.getTokenType()); // abreer türündemi
        assertEquals(3600000L, response.getExpiresIn()); // 3600000 saniyemi gecerlilik süresi

        assertEquals("ahmet", getJwtService().extractUsername(response.getToken()));
    }

    @Test
    void login_shouldThrowExceptionWhenPasswordIsIncorrect() {

        createUser("mehmet", "mehmet@test.com", "123456");

        LoginRequestDto request = createLoginRequest("mehmet", "wrong-password");

        assertThrows(
                BadCredentialsException.class,
                () -> authService.login(request)
        );
    }

    @Test
    void login_shouldThrowExceptionWhenUserDoesNotExist() {

        LoginRequestDto request = createLoginRequest("unknown", "123456");

        assertThrows(
                org.springframework.security.core.userdetails.UsernameNotFoundException.class,
                () -> authService.login(request)
        );
    }

    @Test
    void login_shouldThrowExceptionWhenUserIsDisabled() {

        User user = createUser("disabled", "disabled@test.com", "123456");
        user.setEnabled(false);
        userRepository.update(user);

        LoginRequestDto request = createLoginRequest("disabled", "123456");

        assertThrows(
                DisabledException.class,
                () -> authService.login(request)
        );
    }

    private User createUser(String username, String email, String rawPassword) {

        User user = new User(
                username,
                email,
                passwordEncoder.encode(rawPassword)
        );

        user.setRoles(Set.of(RoleName.values()[0]));
        user.setEnabled(true);

        return userRepository.save(user);
    }

    private LoginRequestDto createLoginRequest(String username, String password) {

        LoginRequestDto request = new LoginRequestDto();
        request.setUsername(username);
        request.setPassword(password);

        return request;
    }

    // JWT işlemlerini yapabilmek için JwtService sınıfını alır.
    @Autowired
    private JwtService jwtService;

    // JwtService nesnesini döndürür.
    private JwtService getJwtService() {
        return jwtService;
    }

    // Test sırasında kullanılacak güvenlik ayarlarını tanımlar.
    @Configuration
    static class TestSecurityConfig {

        // Kullanıcı şifrelerini BCrypt ile şifrelemek için PasswordEncoder oluşturur.
        @Bean
        public PasswordEncoder passwordEncoder() {
            return new BCryptPasswordEncoder();
        }

        // Kullanıcı adı ve şifre doğrulamasını yapacak AuthenticationManager oluşturur.
        @Bean
        public AuthenticationManager authenticationManager(
                CustomUserDetailsService userDetailsService,
                PasswordEncoder passwordEncoder
        ) {

            // Kullanıcı bilgilerini kontrol edecek doğrulama sağlayıcısını oluşturur.
            DaoAuthenticationProvider provider =
                    new DaoAuthenticationProvider(userDetailsService);

            // Şifre kontrolünde BCrypt kullanmasını sağlar.
            provider.setPasswordEncoder(passwordEncoder);

            // Doğrulama işlemlerini yöneten nesneyi döndürür.
            return new ProviderManager(provider);
        }
    }
}
