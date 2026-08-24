import axios from 'axios';
import { mockUser, mockHistory, normalRanges } from '../data/mockData';

// -----------------------------------------------------------------------
// This is the ONLY file that should know how to talk to the backend.
// Right now the Spring Boot + MySQL backend does not exist yet, so every
// function below just returns fake ("mock") data after a tiny fake delay,
// to simulate what a real network request would feel like.
//
// Later, each function's body can be replaced with a real axios call,
// for example:
//
//   export const loginUser = (credentials) =>
//     apiClient.post('/auth/login', credentials).then((res) => res.data);
//
// and the rest of the app (pages/components) will not need to change,
// because they only ever call these functions, never axios directly.
// -----------------------------------------------------------------------

// Base axios instance, already pointed at where the Spring Boot API
// will eventually live. Not used yet, but ready for later.
export const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Small helper to fake network latency for the mock functions below.
const fakeDelay = (data, ms = 500) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

// ---------------- AUTH ----------------

export const registerUser = async (formData) => {
  // TODO (backend): apiClient.post('/auth/register', formData)
  console.log('Mock register called with:', formData);
  return fakeDelay({ success: true, message: 'Account created successfully.' });
};

export const loginUser = async (credentials) => {
  // TODO (backend): apiClient.post('/auth/login', credentials)
  console.log('Mock login called with:', credentials);
  return fakeDelay({
    success: true,
    token: 'mock-token-123',
    user: mockUser,
  });
};

// ---------------- PROFILE ----------------

export const getProfile = async () => {
  // TODO (backend): apiClient.get('/profile')
  return fakeDelay({
    ...mockUser,
    assessmentsCount: mockHistory.length,
  });
};

// ---------------- HEALTH ASSESSMENT ----------------

// Very simple mock "risk engine". This is NOT machine learning,
// just basic if/else rules so the frontend has something to show.
const calculateMockRisk = (values) => {
  const flags = [];

  if (values.bmi > normalRanges.bmi.max) flags.push(normalRanges.bmi.label);
  if (values.systolic > normalRanges.systolic.max) flags.push(normalRanges.systolic.label);
  if (values.diastolic > normalRanges.diastolic.max) flags.push(normalRanges.diastolic.label);
  if (values.glucose > normalRanges.glucose.max) flags.push(normalRanges.glucose.label);
  if (values.cholesterol > normalRanges.cholesterol.max) flags.push(normalRanges.cholesterol.label);
  if (values.heartRate > normalRanges.heartRate.max) flags.push(normalRanges.heartRate.label);

  let risk = 'LOW';
  if (flags.length >= 3) risk = 'HIGH';
  else if (flags.length >= 1) risk = 'MODERATE';

  return { risk, flags };
};

export const submitAssessment = async (formValues) => {
  // TODO (backend): apiClient.post('/assessments', formValues)
  const heightInMeters = formValues.height / 100;
  const bmi = Number(
    (formValues.weight / (heightInMeters * heightInMeters)).toFixed(1)
  );

  const values = { ...formValues, bmi };
  const { risk, flags } = calculateMockRisk(values);

  const result = {
    id: mockHistory.length + 1,
    date: new Date().toISOString().slice(0, 10),
    ...values,
    risk,
    flags,
  };

  // Keep it in the in-memory mock history so Dashboard/History show it too.
  mockHistory.push(result);

  return fakeDelay(result);
};

// ---------------- HISTORY / DASHBOARD ----------------

export const getHistory = async () => {
  // TODO (backend): apiClient.get('/assessments')
  return fakeDelay([...mockHistory]);
};

export const getLatestAssessment = async () => {
  // TODO (backend): apiClient.get('/assessments/latest')
  const latest = mockHistory[mockHistory.length - 1] || null;
  return fakeDelay(latest);
};
