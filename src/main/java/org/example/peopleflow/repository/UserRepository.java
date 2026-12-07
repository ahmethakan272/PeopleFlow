
package org.example.peopleflow.repository;

import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;

import java.util.List;
import java.util.Optional;

public interface UserRepository {

    User save(User user);

    List<User> findAll();

    Optional<User> findById(Long id);

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    List<User> findByRole(RoleName role);

    List<User> findByEnabled(boolean enabled);

    List<User> findEnabledUsers();

    List<User> findDisabledUsers();

    User update(User user);

    void deleteById(Long id);

    void delete(User user);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    long count();

    long countByRole(RoleName role);
}
