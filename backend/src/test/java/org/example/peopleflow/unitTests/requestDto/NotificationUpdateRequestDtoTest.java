package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.NotificationUpdateRequestDto;
import org.example.peopleflow.enums.NotificationType;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class NotificationUpdateRequestDtoTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    @BeforeAll
    static void setUp() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @AfterAll
    static void tearDown() {
        factory.close();
    }

    @Test
    void shouldAcceptValidTitle() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle(null);
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyTitle() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("a".repeat(151));
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptTitleWith150Characters() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("a".repeat(150));
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidMessage() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullMessage() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage(null);
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyMessage() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectMessageLongerThan1000Characters() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("a".repeat(1001));
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptMessageWith1000Characters() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("a".repeat(1000));
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidNotificationType() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullNotificationType() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(null);
        dto.setUserId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidUserId() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullUserId() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroUserId() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeUserId() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();
        dto.setTitle("Yeni bildirim");
        dto.setMessage("Yeni bir bildiriminiz var.");
        dto.setType(NotificationType.values()[0]);
        dto.setUserId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHaveReadFalseByDefault() {
        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto();

        assertFalse(dto.isRead());
    }
}