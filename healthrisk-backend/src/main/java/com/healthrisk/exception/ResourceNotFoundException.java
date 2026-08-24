package com.healthrisk.exception;

/**
 * Thrown when a requested User or HealthAssessment cannot be found.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
