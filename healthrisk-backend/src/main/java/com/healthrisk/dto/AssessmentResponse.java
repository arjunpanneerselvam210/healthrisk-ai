package com.healthrisk.dto;

import com.healthrisk.entity.HealthAssessment;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Data returned to the client after an assessment is created (or fetched).
 */
public class AssessmentResponse {

    private Long id;
    private Long userId;
    private Integer age;
    private String gender;
    private Double height;
    private Double weight;
    private Double bmi;
    private Integer systolicBP;
    private Integer diastolicBP;
    private Double glucose;
    private Double cholesterol;
    private Integer heartRate;
    private String riskLevel;
    private String message;
    private List<String> contributingFactors;
    private LocalDateTime createdAt;

    public AssessmentResponse() {
    }

    public AssessmentResponse(HealthAssessment assessment, String message, List<String> contributingFactors) {
        this.id = assessment.getId();
        this.userId = assessment.getUserId();
        this.age = assessment.getAge();
        this.gender = assessment.getGender();
        this.height = assessment.getHeight();
        this.weight = assessment.getWeight();
        this.bmi = assessment.getBmi();
        this.systolicBP = assessment.getSystolicBP();
        this.diastolicBP = assessment.getDiastolicBP();
        this.glucose = assessment.getGlucose();
        this.cholesterol = assessment.getCholesterol();
        this.heartRate = assessment.getHeartRate();
        this.riskLevel = assessment.getRiskLevel();
        this.message = message;
        this.contributingFactors = contributingFactors;
        this.createdAt = assessment.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public Double getHeight() {
        return height;
    }

    public void setHeight(Double height) {
        this.height = height;
    }

    public Double getWeight() {
        return weight;
    }

    public void setWeight(Double weight) {
        this.weight = weight;
    }

    public Double getBmi() {
        return bmi;
    }

    public void setBmi(Double bmi) {
        this.bmi = bmi;
    }

    public Integer getSystolicBP() {
        return systolicBP;
    }

    public void setSystolicBP(Integer systolicBP) {
        this.systolicBP = systolicBP;
    }

    public Integer getDiastolicBP() {
        return diastolicBP;
    }

    public void setDiastolicBP(Integer diastolicBP) {
        this.diastolicBP = diastolicBP;
    }

    public Double getGlucose() {
        return glucose;
    }

    public void setGlucose(Double glucose) {
        this.glucose = glucose;
    }

    public Double getCholesterol() {
        return cholesterol;
    }

    public void setCholesterol(Double cholesterol) {
        this.cholesterol = cholesterol;
    }

    public Integer getHeartRate() {
        return heartRate;
    }

    public void setHeartRate(Integer heartRate) {
        this.heartRate = heartRate;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<String> getContributingFactors() {
        return contributingFactors;
    }

    public void setContributingFactors(List<String> contributingFactors) {
        this.contributingFactors = contributingFactors;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
