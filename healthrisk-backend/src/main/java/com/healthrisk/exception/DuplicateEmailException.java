package com.healthrisk.exception;

/**
 * Thrown when someone tries to register with an email that is already used.
 */
public class DuplicateEmailException extends RuntimeException {

    public DuplicateEmailException(String message) {
        super(message);
    }
}
