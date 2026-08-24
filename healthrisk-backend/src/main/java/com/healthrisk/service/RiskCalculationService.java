package com.healthrisk.service;

import com.healthrisk.dto.AssessmentRequest;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

/**
 * ---------------------------------------------------------------------
 *  SIMPLE, RULE-BASED RISK CALCULATION SERVICE
 * ---------------------------------------------------------------------
 *  IMPORTANT: This is NOT a medically validated risk model.
 *  It does NOT use machine learning, AI, or any clinical algorithm.
 *  It is a basic educational scoring system based on commonly known
 *  "normal range" reference values, intended for demonstration purposes only.
 * ---------------------------------------------------------------------
 *
 * HOW IT WORKS:
 *  1. We start with a score of 0.
 *  2. For every health parameter that falls outside its configured
 *     "normal" reference range, we add points to the score.
 *  3. At the end, the total score is mapped to a risk level:
 *       0-1  -> LOW
 *       2-3  -> MODERATE
 *       4+   -> HIGH
 *  4. We also keep a list of human-readable reasons ("contributing factors")
 *     explaining which parameters pushed the score up.
 */
@Service
public class RiskCalculationService {

    // ---- Reference ranges used by the scoring rules below ----
    // These are simple, commonly cited thresholds - NOT medical advice.

    private static final double BMI_UNDERWEIGHT = 18.5;
    private static final double BMI_OVERWEIGHT = 25.0;
    private static final double BMI_OBESE = 30.0;

    private static final int SYSTOLIC_ELEVATED = 130;
    private static final int SYSTOLIC_HIGH = 140;

    private static final int DIASTOLIC_ELEVATED = 85;
    private static final int DIASTOLIC_HIGH = 90;

    private static final double GLUCOSE_PREDIABETES = 100.0;
    private static final double GLUCOSE_DIABETES = 126.0;

    private static final double CHOLESTEROL_BORDERLINE = 200.0;
    private static final double CHOLESTEROL_HIGH = 240.0;

    private static final int HEART_RATE_LOW = 60;
    private static final int HEART_RATE_HIGH = 100;

    /**
     * Simple container that holds the result of a risk calculation.
     */
    public static class RiskResult {
        private final int score;
        private final String riskLevel;
        private final List<String> contributingFactors;

        public RiskResult(int score, String riskLevel, List<String> contributingFactors) {
            this.score = score;
            this.riskLevel = riskLevel;
            this.contributingFactors = contributingFactors;
        }

        public int getScore() {
            return score;
        }

        public String getRiskLevel() {
            return riskLevel;
        }

        public List<String> getContributingFactors() {
            return contributingFactors;
        }
    }

    /**
     * Calculates BMI from height (cm) and weight (kg).
     * Formula: BMI = weight(kg) / (height(m))^2
     * Height is received in centimeters, so we convert it to meters first.
     */
    public double calculateBmi(double heightCm, double weightKg) {
        double heightMeters = heightCm / 100.0;
        double bmi = weightKg / (heightMeters * heightMeters);
        // round to 1 decimal place
        return Math.round(bmi * 10.0) / 10.0;
    }

    /**
     * Runs the simple rule-based scoring system described above.
     */
    public RiskResult calculateRisk(AssessmentRequest request, double bmi) {
        int score = 0;
        List<String> contributingFactors = new ArrayList<>();

        // --- Rule 1: BMI ---
        if (bmi < BMI_UNDERWEIGHT) {
            score += 1;
            contributingFactors.add("Underweight BMI");
        } else if (bmi >= BMI_OBESE) {
            score += 2;
            contributingFactors.add("Obese BMI range");
        } else if (bmi >= BMI_OVERWEIGHT) {
            score += 1;
            contributingFactors.add("Overweight BMI range");
        }

        // --- Rule 2: Blood pressure (systolic + diastolic) ---
        boolean highBP = false;
        boolean elevatedBP = false;
        if (request.getSystolicBP() != null) {
            if (request.getSystolicBP() >= SYSTOLIC_HIGH) {
                highBP = true;
            } else if (request.getSystolicBP() >= SYSTOLIC_ELEVATED) {
                elevatedBP = true;
            }
        }
        if (request.getDiastolicBP() != null) {
            if (request.getDiastolicBP() >= DIASTOLIC_HIGH) {
                highBP = true;
            } else if (request.getDiastolicBP() >= DIASTOLIC_ELEVATED) {
                elevatedBP = true;
            }
        }
        if (highBP) {
            score += 2;
            contributingFactors.add("High blood pressure");
        } else if (elevatedBP) {
            score += 1;
            contributingFactors.add("Elevated blood pressure");
        }

        // --- Rule 3: Glucose ---
        if (request.getGlucose() != null) {
            if (request.getGlucose() >= GLUCOSE_DIABETES) {
                score += 2;
                contributingFactors.add("High glucose");
            } else if (request.getGlucose() >= GLUCOSE_PREDIABETES) {
                score += 1;
                contributingFactors.add("Elevated glucose");
            }
        }

        // --- Rule 4: Cholesterol ---
        if (request.getCholesterol() != null) {
            if (request.getCholesterol() >= CHOLESTEROL_HIGH) {
                score += 2;
                contributingFactors.add("High cholesterol");
            } else if (request.getCholesterol() >= CHOLESTEROL_BORDERLINE) {
                score += 1;
                contributingFactors.add("Borderline high cholesterol");
            }
        }

        // --- Rule 5: Heart rate (resting) ---
        if (request.getHeartRate() != null) {
            if (request.getHeartRate() > HEART_RATE_HIGH) {
                score += 1;
                contributingFactors.add("Elevated resting heart rate");
            } else if (request.getHeartRate() < HEART_RATE_LOW) {
                score += 1;
                contributingFactors.add("Low resting heart rate");
            }
        }

        // --- Map score to risk level ---
        String riskLevel;
        if (score >= 4) {
            riskLevel = "HIGH";
        } else if (score >= 2) {
            riskLevel = "MODERATE";
        } else {
            riskLevel = "LOW";
        }

        return new RiskResult(score, riskLevel, contributingFactors);
    }

    /**
     * Builds a simple, friendly message describing the result.
     * Always makes clear this is an estimate, not a diagnosis.
     */
    public String buildMessage(String riskLevel) {
        return switch (riskLevel) {
            case "LOW" -> "Your assessment indicates a low estimated risk category.";
            case "MODERATE" -> "Your assessment indicates a moderate estimated risk category.";
            case "HIGH" -> "Your assessment indicates a high estimated risk category. Consider consulting a healthcare professional.";
            default -> "Your assessment has been calculated.";
        };
    }
}
