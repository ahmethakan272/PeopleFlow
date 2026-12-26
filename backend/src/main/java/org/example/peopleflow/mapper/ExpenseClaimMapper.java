 package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.ExpenseClaimCreateRequestDto;
import org.example.peopleflow.dto.request.ExpenseClaimUpdateRequestDto;
import org.example.peopleflow.dto.response.ExpenseClaimResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.ExpenseClaim;

public class ExpenseClaimMapper {

    public static ExpenseClaim toEntity(
            ExpenseClaimCreateRequestDto dto,
            Employee employee,
            Employee reviewer) {

        ExpenseClaim expenseClaim = new ExpenseClaim();

        expenseClaim.setTitle(dto.getTitle());
        expenseClaim.setDescription(dto.getDescription());
        expenseClaim.setCategory(dto.getCategory());
        expenseClaim.setAmount(dto.getAmount());
        expenseClaim.setCurrency(dto.getCurrency());
        expenseClaim.setExpenseDate(dto.getExpenseDate());
        expenseClaim.setStatus(dto.getStatus());
        expenseClaim.setReceiptUrl(dto.getReceiptUrl());
        expenseClaim.setEmployee(employee);
        expenseClaim.setReviewer(reviewer);

        return expenseClaim;
    }

    public static void updateEntity(
            ExpenseClaimUpdateRequestDto dto,
            ExpenseClaim expenseClaim,
            Employee employee,
            Employee reviewer) {

        expenseClaim.setTitle(dto.getTitle());
        expenseClaim.setDescription(dto.getDescription());
        expenseClaim.setCategory(dto.getCategory());
        expenseClaim.setAmount(dto.getAmount());
        expenseClaim.setCurrency(dto.getCurrency());
        expenseClaim.setExpenseDate(dto.getExpenseDate());
        expenseClaim.setStatus(dto.getStatus());
        expenseClaim.setReceiptUrl(dto.getReceiptUrl());
        expenseClaim.setRejectionReason(dto.getRejectionReason());
        expenseClaim.setEmployee(employee);
        expenseClaim.setReviewer(reviewer);
    }

    public static ExpenseClaimResponseDto toResponseDto(ExpenseClaim expenseClaim) {

        Employee employee = expenseClaim.getEmployee();
        Employee reviewer = expenseClaim.getReviewer();

        return new ExpenseClaimResponseDto(
                expenseClaim.getId(),
                expenseClaim.getTitle(),
                expenseClaim.getDescription(),
                expenseClaim.getCategory(),
                expenseClaim.getAmount(),
                expenseClaim.getCurrency(),
                expenseClaim.getExpenseDate(),
                expenseClaim.getStatus(),
                expenseClaim.getReceiptUrl(),
                expenseClaim.getRejectionReason(),
                expenseClaim.getReviewedAt(),
                employee != null ? employee.getId() : null,
                employee != null
                        ? employee.getFirstName() + " " + employee.getLastName()
                        : null,
                reviewer != null ? reviewer.getId() : null,
                reviewer != null
                        ? reviewer.getFirstName() + " " + reviewer.getLastName()
                        : null,
                expenseClaim.getCreatedAt(),
                expenseClaim.getUpdatedAt()
        );
    }
}
