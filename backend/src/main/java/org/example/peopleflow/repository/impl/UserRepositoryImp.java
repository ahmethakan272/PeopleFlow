package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;
import org.example.peopleflow.repository.UserRepository;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository // Bu Anatasyon sayesinde Servis tarafında User Repository diye çağrılabiliyo
@Transactional
public class UserRepositoryImp implements UserRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public User save(User user) {
        entityManager.persist(user);
        return user;
    }

    @Override
    @Transactional(readOnly = true)
    public List<User> findAll() {
        return entityManager.createQuery(
                "SELECT u FROM User u",
                User.class
        ).getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(User.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findByUsername(String username) {
        return entityManager.createQuery(
                        "SELECT u FROM User u " +
                                "LEFT JOIN FETCH u.employee " +
                                "WHERE u.username = :username",
                        User.class
                ).setParameter("username", username)
                .getResultStream()
                .findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findByEmail(String email) {
        return entityManager.createQuery(
                        "SELECT u FROM User u WHERE u.email = :email",
                        User.class
                ).setParameter("email", email)
                .getResultStream()
                .findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<User> findByRole(RoleName role) {
        return entityManager.createQuery(
                        "SELECT u FROM User u JOIN u.roles r WHERE r = :role",
                        User.class
                ).setParameter("role", role)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<User> findByEnabled(boolean enabled) {
        return entityManager.createQuery(
                        "SELECT u FROM User u WHERE u.enabled = :enabled",
                        User.class
                ).setParameter("enabled", enabled)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<User> findEnabledUsers() {
        return findByEnabled(true);
    }

    @Override
    @Transactional(readOnly = true)
    public List<User> findDisabledUsers() {
        return findByEnabled(false);
    }

    @Override
    public User update(User user) {
        return entityManager.merge(user);
    }

    @Override
    public void deleteById(Long id) {
        User user = entityManager.find(User.class, id);

        if (user != null) {
            entityManager.remove(user);
        }
    }

    @Override
    public void delete(User user) {
        User managedUser = entityManager.contains(user)
                ? user
                : entityManager.merge(user);

        entityManager.remove(managedUser);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery(
                "DELETE FROM User"
        ).executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(User.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByUsername(String username) {
        Long result = entityManager.createQuery(
                        "SELECT COUNT(u) FROM User u WHERE u.username = :username",
                        Long.class
                ).setParameter("username", username)
                .getSingleResult();

        return result > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        Long result = entityManager.createQuery(
                        "SELECT COUNT(u) FROM User u WHERE u.email = :email",
                        Long.class
                ).setParameter("email", email)
                .getSingleResult();

        return result > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager.createQuery(
                "SELECT COUNT(u) FROM User u",
                Long.class
        ).getSingleResult();
    }

    @Override
    @Transactional(readOnly = true)
    public long countByRole(RoleName role) {
        return entityManager.createQuery(
                        "SELECT COUNT(DISTINCT u) FROM User u JOIN u.roles r WHERE r = :role",
                        Long.class
                ).setParameter("role", role)
                .getSingleResult();
    }
}
