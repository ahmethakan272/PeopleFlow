package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.Attendance;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.AttendanceStatus;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.AttendanceRepository;
import org.example.peopleflow.repository.impl.AttendanceRepositoryImp;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(AttendanceRepositoryImp.class)
class AttendanceRepositoryTest {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @PersistenceContext
    private EntityManager entityManager;

    private Employee createEmployee() {
        Employee employee = new Employee();

        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId("1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        entityManager.persist(employee);

        return employee;
    }

    private Attendance createAttendance(Employee employee, LocalDate workDate) {
        Attendance attendance = new Attendance();

        attendance.setEmployee(employee);
        attendance.setWorkDate(workDate);
        attendance.setCheckIn(workDate.atTime(9, 0));
        attendance.setCheckOut(workDate.atTime(18, 0));
        attendance.setBreakDurationMinutes(60);
        attendance.setOvertimeMinutes(0);
        attendance.setTotalWorkMinutes(480);
        attendance.setStatus(AttendanceStatus.PRESENT);
        attendance.setDescription("Test attendance");

        return attendance;
    }

    @Test
    void shouldSaveAttendance() {
        Employee employee = createEmployee();
        Attendance attendance = createAttendance(
                employee, LocalDate.of(2025, 5, 10)
        );

        Attendance saved = attendanceRepository.save(attendance);

        assertNotNull(saved.getId());
        assertEquals(LocalDate.of(2025, 5, 10), saved.getWorkDate());
    }

    @Test
    void shouldFindAllAttendances() {
        Employee employee = createEmployee();

        attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 11))
        );

        List<Attendance> attendances = attendanceRepository.findAll();

        assertEquals(2, attendances.size());
    }

    @Test
    void shouldFindAttendanceById() {
        Employee employee = createEmployee();

        Attendance saved = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        var result = attendanceRepository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void shouldReturnEmptyWhenAttendanceIdDoesNotExist() {
        assertTrue(attendanceRepository.findById(-1L).isEmpty());
    }

    @Test
    void shouldFindAttendancesByEmployeeId() {
        Employee employee = createEmployee();

        Attendance saved = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        List<Attendance> result =
                attendanceRepository.findByEmployeeId(employee.getId());

        assertTrue(result.stream().anyMatch(
                a -> a.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindAttendancesByWorkDate() {
        Employee employee = createEmployee();
        LocalDate workDate = LocalDate.of(2025, 5, 10);

        Attendance saved = attendanceRepository.save(
                createAttendance(employee, workDate)
        );

        List<Attendance> result =
                attendanceRepository.findByWorkDate(workDate);

        assertTrue(result.stream().anyMatch(
                a -> a.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindAttendanceByEmployeeIdAndWorkDate() {
        Employee employee = createEmployee();
        LocalDate workDate = LocalDate.of(2025, 5, 10);

        Attendance saved = attendanceRepository.save(
                createAttendance(employee, workDate)
        );

        var result = attendanceRepository.findByEmployeeIdAndWorkDate(
                employee.getId(), workDate
        );

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void shouldFindAttendancesByStatus() {
        Employee employee = createEmployee();

        Attendance saved = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        List<Attendance> result =
                attendanceRepository.findByStatus("PRESENT");

        assertTrue(result.stream().anyMatch(
                a -> a.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldUpdateAttendance() {
        Employee employee = createEmployee();

        Attendance attendance = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        attendance.setDescription("Updated attendance");

        Attendance updated = attendanceRepository.update(attendance);

        assertEquals("Updated attendance", updated.getDescription());
    }

    @Test
    void shouldDeleteAttendanceById() {
        Employee employee = createEmployee();

        Attendance attendance = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        Long id = attendance.getId();

        attendanceRepository.deleteById(id);

        assertFalse(attendanceRepository.existsById(id));
    }

    @Test
    void shouldDeleteAttendance() {
        Employee employee = createEmployee();

        Attendance attendance = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        Long id = attendance.getId();

        attendanceRepository.delete(attendance);

        assertFalse(attendanceRepository.existsById(id));
    }

    @Test
    void shouldDeleteAllAttendances() {
        Employee employee = createEmployee();

        attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 11))
        );

        attendanceRepository.deleteAll();

        assertEquals(0, attendanceRepository.count());
    }

    @Test
    void shouldCheckAttendanceExistsById() {
        Employee employee = createEmployee();

        Attendance attendance = attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        assertTrue(attendanceRepository.existsById(attendance.getId()));
    }

    @Test
    void shouldCheckAttendanceExistsByEmployeeIdAndWorkDate() {
        Employee employee = createEmployee();
        LocalDate workDate = LocalDate.of(2025, 5, 10);

        attendanceRepository.save(
                createAttendance(employee, workDate)
        );

        assertTrue(
                attendanceRepository.existsByEmployeeIdAndWorkDate(
                        employee.getId(), workDate
                )
        );
    }

    @Test
    void shouldReturnAttendanceCount() {
        Employee employee = createEmployee();

        attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 10))
        );

        attendanceRepository.save(
                createAttendance(employee, LocalDate.of(2025, 5, 11))
        );

        assertEquals(2, attendanceRepository.count());
    }
}
