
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
    public CommandLineRunner createUsers(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {

            // Admin kullanıcısı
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

            // Manager kullanıcısı
            if (userRepository.findByUsername("manager").isEmpty()) {
                User manager = new User();
                manager.setUsername("manager");
                manager.setEmail("manager@peopleflow.com");
                manager.setPassword(passwordEncoder.encode("Manager123!"));
                manager.setRoles(Set.of(RoleName.MANAGER));
                manager.setEnabled(true);
                userRepository.save(manager);
                System.out.println("Manager user created successfully!");
            }

            // HR kullanıcısı
            if (userRepository.findByUsername("hr").isEmpty()) {
                User hr = new User();
                hr.setUsername("hr");
                hr.setEmail("hr@peopleflow.com");
                hr.setPassword(passwordEncoder.encode("Hr123!"));
                hr.setRoles(Set.of(RoleName.HR));
                hr.setEnabled(true);
                userRepository.save(hr);
                System.out.println("HR user created successfully!");
            }

            // Employee kullanıcısı
            if (userRepository.findByUsername("employee").isEmpty()) {
                User employee = new User();
                employee.setUsername("employee");
                employee.setEmail("employee@peopleflow.com");
                employee.setPassword(passwordEncoder.encode("Employee123!"));
                employee.setRoles(Set.of(RoleName.EMPLOYEE));
                employee.setEnabled(true);
                userRepository.save(employee);
                System.out.println("Employee user created successfully!");
            }
        };
    }
}
