package com.healthrisk.service;

import com.healthrisk.dto.AssessmentRequest;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Basic unit tests for the simple, rule-based risk calculation logic.
 * No Spring context needed here - just plain Java object testing.
 */
class RiskCalculationServiceTest {

    private final RiskCalculationService service = new RiskCalculationService();

    @Test
    void calculateBmi_returnsCorrectValue() {
        // height 170cm, weight 70kg -> BMI ~24.2
        double bmi = service.calculateBmi(170, 70);
        assertEquals(24.2, bmi, 0.1);
    }

    @Test
    void calculateRisk_normalValues_returnsLowRisk() {
        AssessmentRequest request = new AssessmentRequest();
        request.setSystolicBP(115);
        request.setDiastolicBP(75);
        request.setGlucose(90.0);
        request.setCholesterol(180.0);
        request.setHeartRate(70);

        RiskCalculationService.RiskResult result = service.calculateRisk(request, 22.0);

        assertEquals("LOW", result.getRiskLevel());
        assertTrue(result.getContributingFactors().isEmpty());
    }

    @Test
    void calculateRisk_multipleAbnormalValues_returnsHighRisk() {
        AssessmentRequest request = new AssessmentRequest();
        request.setSystolicBP(150);   // high BP -> +2
        request.setDiastolicBP(95);   // high BP (already counted once)
        request.setGlucose(140.0);    // high glucose -> +2
        request.setCholesterol(180.0);
        request.setHeartRate(70);

        // BMI 32 -> obese -> +2
        RiskCalculationService.RiskResult result = service.calculateRisk(request, 32.0);

        assertEquals("HIGH", result.getRiskLevel());
        assertTrue(result.getScore() >= 4);
        assertTrue(result.getContributingFactors().contains("High blood pressure"));
        assertTrue(result.getContributingFactors().contains("High glucose"));
        assertTrue(result.getContributingFactors().contains("Obese BMI range"));
    }

    @Test
    void calculateRisk_moderateValues_returnsModerateRisk() {
        AssessmentRequest request = new AssessmentRequest();
        request.setSystolicBP(135);   // elevated -> +1
        request.setDiastolicBP(80);
        request.setGlucose(110.0);    // elevated -> +1
        request.setCholesterol(180.0);
        request.setHeartRate(70);

        RiskCalculationService.RiskResult result = service.calculateRisk(request, 22.0);

        assertEquals("MODERATE", result.getRiskLevel());
        assertEquals(2, result.getScore());
    }
}
