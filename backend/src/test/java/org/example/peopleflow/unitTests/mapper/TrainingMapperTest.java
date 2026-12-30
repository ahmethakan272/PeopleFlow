package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.TrainingCreateRequestDto;
import org.example.peopleflow.dto.request.TrainingUpdateRequestDto;
import org.example.peopleflow.dto.response.TrainingResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Training;
import org.example.peopleflow.enums.TrainingStatus;
import org.example.peopleflow.mapper.TrainingMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class TrainingMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        Employee employee = new Employee();
        employee.setId(1L);

        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Eğitimi");
        dto.setDescription("Java programlama eğitimi");
        dto.setInstructor("Ahmet Yılmaz");
        dto.setProvider("PeopleFlow Academy");
        dto.setStartDate(LocalDate.of(2026, 12, 1));
        dto.setEndDate(LocalDate.of(2026, 12, 10));
        dto.setDurationHours(40);
        dto.setStatus(TrainingStatus.PLANNED);
        dto.setCertificate("Java Sertifikası");

        Training training = TrainingMapper.toEntity(dto, employee);

        assertEquals("Java Eğitimi", training.getTitle());
        assertEquals("Java programlama eğitimi", training.getDescription());
        assertEquals("Ahmet Yılmaz", training.getInstructor());
        assertEquals("PeopleFlow Academy", training.getProvider());
        assertEquals(LocalDate.of(2026, 12, 1), training.getStartDate());
        assertEquals(LocalDate.of(2026, 12, 10), training.getEndDate());
        assertEquals(40, training.getDurationHours());
        assertEquals(TrainingStatus.PLANNED, training.getStatus());
        assertEquals(employee, training.getEmployee());
        assertEquals("Java Sertifikası", training.getCertificate());
    }

    @Test
    void shouldUpdateExistingEntity() {
        Training training = new Training();

        Employee employee = new Employee();
        employee.setId(2L);

        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Güncel Java Eğitimi");
        dto.setDescription("Güncellenmiş eğitim açıklaması");
        dto.setInstructor("Mehmet Demir");
        dto.setProvider("Tech Academy");
        dto.setStartDate(LocalDate.of(2026, 12, 5));
        dto.setEndDate(LocalDate.of(2026, 12, 15));
        dto.setDurationHours(50);
        dto.setStatus(TrainingStatus.values()[0]);
        dto.setCertificate("Yeni Sertifika");

        TrainingMapper.updateEntity(dto, training, employee);

        assertEquals("Güncel Java Eğitimi", training.getTitle());
        assertEquals("Güncellenmiş eğitim açıklaması", training.getDescription());
        assertEquals("Mehmet Demir", training.getInstructor());
        assertEquals("Tech Academy", training.getProvider());
        assertEquals(LocalDate.of(2026, 12, 5), training.getStartDate());
        assertEquals(LocalDate.of(2026, 12, 15), training.getEndDate());
        assertEquals(50, training.getDurationHours());
        assertEquals(TrainingStatus.values()[0], training.getStatus());
        assertEquals(employee, training.getEmployee());
        assertEquals("Yeni Sertifika", training.getCertificate());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");

        Training training = new Training();
        training.setId(10L);
        training.setTitle("Java Eğitimi");
        training.setDescription("Java programlama eğitimi");
        training.setInstructor("Ahmet Yılmaz");
        training.setProvider("PeopleFlow Academy");
        training.setStartDate(LocalDate.of(2026, 12, 1));
        training.setEndDate(LocalDate.of(2026, 12, 10));
        training.setDurationHours(40);
        training.setStatus(TrainingStatus.PLANNED);
        training.setEmployee(employee);
        training.setCertificate("Java Sertifikası");

        TrainingResponseDto dto = TrainingMapper.toResponseDto(training);

        assertEquals(10L, dto.getId());
        assertEquals("Java Eğitimi", dto.getTitle());
        assertEquals("Java programlama eğitimi", dto.getDescription());
        assertEquals("Ahmet Yılmaz", dto.getInstructor());
        assertEquals("PeopleFlow Academy", dto.getProvider());
        assertEquals(LocalDate.of(2026, 12, 1), dto.getStartDate());
        assertEquals(LocalDate.of(2026, 12, 10), dto.getEndDate());
        assertEquals(40, dto.getDurationHours());
        assertEquals(TrainingStatus.PLANNED, dto.getStatus());
        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ahmet Yılmaz", dto.getEmployeeName());
        assertEquals("Java Sertifikası", dto.getCertificate());

        assertNull(dto.getCreatedAt());
        assertNull(dto.getUpdatedAt());
    }
}