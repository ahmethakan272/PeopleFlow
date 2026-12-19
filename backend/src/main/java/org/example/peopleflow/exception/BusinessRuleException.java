package org.example.peopleflow.exception; // 400 Bad Request

public class BusinessRuleException extends RuntimeException {

    public BusinessRuleException(String message) {
        super(message);
    }
}