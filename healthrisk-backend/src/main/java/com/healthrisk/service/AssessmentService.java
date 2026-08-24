package com.healthrisk.service;

import com.healthrisk.dto.AssessmentRequest;
import com.healthrisk.dto.AssessmentResponse;
import com.healthrisk.entity.HealthAssessment;
import com.healthrisk.exception.ResourceNotFoundException;
import com.healthrisk.repository.AssessmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Contains the business logic for submitting and retrieving health assessments.
 *
 * Flow for creating an assessment:
 *   1. Verify the user exists.
 *   2. Calculate BMI.
 *   3. Run the simple rule-based risk calculation.
 *   4. Save everything to MySQL.
 *   5. Return the result, including which factors contributed to the score.
 */
@Service
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final RiskCalculationService riskCalculationService;
    private final UserService userService;

    public AssessmentService(AssessmentRepository assessmentRepository,
                              RiskCalculationService riskCalculationService,
                              UserService userService) {
        this.assessmentRepository = assessmentRepository;
        this.riskCalculationService = riskCalculationService;
        this.userService = userService;
    }

    public AssessmentResponse createAssessment(AssessmentRequest request) {
        // Step 1: make sure the user actually exists
        userService.getUserEntityById(request.getUserId());

        // Step 2: calculate BMI
        double bmi = riskCalculationService.calculateBmi(request.getHeight(), request.getWeight());

        // Step 3: calculate risk using the simple rule-based scoring system
        RiskCalculationService.RiskResult riskResult = riskCalculationService.calculateRisk(request, bmi);

        // Step 4: build and save the entity
        HealthAssessment assessment = new HealthAssessment();
        assessment.setUserId(request.getUserId());
        assessment.setAge(request.getAge());
        assessment.setGender(request.getGender());
        assessment.setHeight(request.getHeight());
        assessment.setWeight(request.getWeight());
        assessment.setBmi(bmi);
        assessment.setSystolicBP(request.getSystolicBP());
        assessment.setDiastolicBP(request.getDiastolicBP());
        assessment.setGlucose(request.getGlucose());
        assessment.setCholesterol(request.getCholesterol());
        assessment.setHeartRate(request.getHeartRate());
        assessment.setRiskLevel(riskResult.getRiskLevel());

        HealthAssessment saved = assessmentRepository.save(assessment);

        // Step 5: build the response
        String message = riskCalculationService.buildMessage(riskResult.getRiskLevel());
        return new AssessmentResponse(saved, message, riskResult.getContributingFactors());
    }

    public AssessmentResponse getAssessmentById(Long id) {
        HealthAssessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment not found with id: " + id));

        String message = riskCalculationService.buildMessage(assessment.getRiskLevel());
        // contributing factors are not stored in the DB (kept simple),
        // so when re-fetching an old assessment we return an empty list here.
        return new AssessmentResponse(assessment, message, List.of());
    }

    public List<AssessmentResponse> getAssessmentsForUser(Long userId) {
        // make sure the user exists first
        userService.getUserEntityById(userId);

        List<HealthAssessment> assessments = assessmentRepository.findByUserIdOrderByCreatedAtDesc(userId);

        return assessments.stream()
                .map(a -> new AssessmentResponse(a, riskCalculationService.buildMessage(a.getRiskLevel()), List.of()))
                .collect(Collectors.toList());
    }

    public void deleteAssessment(Long id) {
        if (!assessmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Assessment not found with id: " + id);
        }
        assessmentRepository.deleteById(id);
    }
}
