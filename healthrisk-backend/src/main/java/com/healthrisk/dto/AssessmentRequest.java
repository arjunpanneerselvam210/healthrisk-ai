package com.healthrisk.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

/**
 * Data sent by the client to submit a new health assessment.
 *
 * height is expected in CENTIMETERS (cm)
 * weight is expected in KILOGRAMS (kg)
 */
public class AssessmentRequest {

    @NotNull(message = "userId is required")
    private Long userId;

    @NotNull(message = "age is required")
    @Positive(message = "age must be positive")
    private Integer age;

    @NotNull(message = "gender is required")
    private String gender;

    @NotNull(message = "height is required")
    @Positive(message = "height must be positive")
    private Double height; // cm

    @NotNull(message = "weight is required")
    @Positive(message = "weight must be positive")
    private Double weight; // kg

    private Integer systolicBP;

    private Integer diastolicBP;

    private Double glucose;

    private Double cholesterol;

    private Integer heartRate;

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
}
