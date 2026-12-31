
package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(UserRepositoryImp.class)
class UserRepositoryTest {

    @Autowired
    private UserRepository repository;

    @PersistenceContext
    private EntityManager entityManager;

    private User createUser() {
        String unique = UUID.randomUUID().toString();

        User user = new User(
                "user_" + unique.substring(0, 8),
                unique.substring(0, 8) + "@test.com",
                "testPassword"
        );

        user.setRoles(Set.of(RoleName.values()[0]));
        user.setEnabled(true);

        return user;
    }

    @Test
    void save_shouldSaveUser() {
        User user = createUser();

        User saved = repository.save(user);

        assertNotNull(saved);
        assertNotNull(saved.getId());
        assertEquals(user.getUsername(), saved.getUsername());
    }

    @Test
    void findAll_shouldReturnAllUsers() {
        repository.save(createUser());
        repository.save(createUser());

        assertTrue(repository.findAll().size() >= 2);
    }

    @Test
    void findById_shouldReturnUserWhenExists() {
        User saved = repository.save(createUser());

        var result = repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getUsername(), result.get().getUsername());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findById(-1L).isEmpty());
    }

    @Test
    void findByUsername_shouldReturnUserWhenExists() {
        User saved = repository.save(createUser());

        var result = repository.findByUsername(saved.getUsername());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findByUsername_shouldReturnEmptyWhenNotExists() {
        assertTrue(
                repository.findByUsername("unknown_user").isEmpty()
        );
    }

    @Test
    void findByEmail_shouldReturnUserWhenExists() {
        User saved = repository.save(createUser());

        var result = repository.findByEmail(saved.getEmail());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findByEmail_shouldReturnEmptyWhenNotExists() {
        assertTrue(
                repository.findByEmail("unknown@test.com").isEmpty()
        );
    }

    @Test
    void findByRole_shouldReturnUsersWithRole() {
        User user = repository.save(createUser());

        var result = repository.findByRole(RoleName.values()[0]);

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(user.getId())
        ));
    }

    @Test
    void findByRole_shouldReturnEmptyWhenNoUserHasRole() {
        assertTrue(
                repository.findByRole(RoleName.values()[0]).isEmpty()
        );
    }

    @Test
    void findByEnabled_shouldReturnEnabledUsers() {
        User user = createUser();
        user.setEnabled(true);
        repository.save(user);

        var result = repository.findByEnabled(true);

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(user.getId())
        ));
    }

    @Test
    void findByEnabled_shouldReturnEmptyWhenNoUserMatches() {
        assertTrue(repository.findByEnabled(false).isEmpty());
    }

    @Test
    void findEnabledUsers_shouldReturnEnabledUsers() {
        User user = createUser();
        user.setEnabled(true);
        repository.save(user);

        var result = repository.findEnabledUsers();

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(user.getId())
        ));
    }

    @Test
    void findDisabledUsers_shouldReturnDisabledUsers() {
        User user = createUser();
        user.setEnabled(false);
        repository.save(user);

        var result = repository.findDisabledUsers();

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(user.getId())
        ));
    }

    @Test
    void update_shouldUpdateUser() {
        User user = repository.save(createUser());

        user.setUsername("updated_username");
        user.setEmail("updated@test.com");
        user.setEnabled(false);

        User updated = repository.update(user);

        assertEquals("updated_username", updated.getUsername());
        assertEquals("updated@test.com", updated.getEmail());
        assertFalse(updated.isEnabled());
    }

    @Test
    void deleteById_shouldDeleteUser() {
        User user = repository.save(createUser());

        repository.deleteById(user.getId());

        assertFalse(repository.existsById(user.getId()));
    }

    @Test
    void deleteById_shouldNotThrowWhenUserDoesNotExist() {
        assertDoesNotThrow(() -> repository.deleteById(-1L));
    }

    @Test
    void delete_shouldDeleteUser() {
        User user = repository.save(createUser());

        repository.delete(user);

        assertFalse(repository.existsById(user.getId()));
    }

    @Test
    void deleteAll_shouldDeleteAllUsers() {
        repository.save(createUser());
        repository.save(createUser());

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenUserExists() {
        User user = repository.save(createUser());

        assertTrue(repository.existsById(user.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenUserDoesNotExist() {
        assertFalse(repository.existsById(-1L));
    }

    @Test
    void existsByUsername_shouldReturnTrueWhenUsernameExists() {
        User user = repository.save(createUser());

        assertTrue(repository.existsByUsername(user.getUsername()));
    }

    @Test
    void existsByUsername_shouldReturnFalseWhenUsernameDoesNotExist() {
        assertFalse(repository.existsByUsername("unknown_user"));
    }

    @Test
    void existsByEmail_shouldReturnTrueWhenEmailExists() {
        User user = repository.save(createUser());

        assertTrue(repository.existsByEmail(user.getEmail()));
    }

    @Test
    void existsByEmail_shouldReturnFalseWhenEmailDoesNotExist() {
        assertFalse(repository.existsByEmail("unknown@test.com"));
    }

    @Test
    void count_shouldReturnUserCount() {
        repository.save(createUser());
        repository.save(createUser());

        assertTrue(repository.count() >= 2);
    }

    @Test
    void countByRole_shouldReturnUsersWithRoleCount() {
        repository.save(createUser());

        assertTrue(repository.countByRole(RoleName.values()[0]) >= 1);
    }

    @Test
    void countByRole_shouldReturnZeroWhenNoUserHasRole() {
        assertEquals(
                0,
                repository.countByRole(RoleName.values()[0])
        );
    }
}
