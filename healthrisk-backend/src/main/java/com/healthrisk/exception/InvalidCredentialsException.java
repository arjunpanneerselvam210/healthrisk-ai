package com.healthrisk.exception;

/**
 * Thrown when login email/password do not match.
 */
public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException(String message) {
        super(message);
    }
}
