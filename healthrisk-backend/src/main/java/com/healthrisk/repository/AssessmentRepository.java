package com.healthrisk.repository;

import com.healthrisk.entity.HealthAssessment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Handles database access for the HealthAssessment entity.
 * Spring Data JPA automatically implements this interface at runtime.
 */
public interface AssessmentRepository extends JpaRepository<HealthAssessment, Long> {

    List<HealthAssessment> findByUserIdOrderByCreatedAtDesc(Long userId);
}
