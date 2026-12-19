package org.example.peopleflow.config;

import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;
import org.example.peopleflow.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
public class AdminInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {

            if (userRepository.findByUsername("admin").isEmpty()) {

                User admin = new User();

                admin.setUsername("admin");
                admin.setEmail("admin@peopleflow.com");
                admin.setPassword(passwordEncoder.encode("Admin123!"));
                admin.setRoles(Set.of(RoleName.ADMIN));
                admin.setEnabled(true);

                userRepository.save(admin);

                System.out.println("Admin user created successfully!");
            }
        };
    }
}
