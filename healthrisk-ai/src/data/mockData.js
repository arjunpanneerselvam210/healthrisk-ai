// Temporary mock data.
// Later this file can be deleted once the Spring Boot + MySQL backend
// is connected, because api.js will fetch real data instead.

export const mockUser = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
};

// Reference / "normal" ranges used to explain WHY a risk level was given.
// A real backend would likely store/calculate this, but for the frontend
// mock we just hardcode simple thresholds.
export const normalRanges = {
  bmi: { max: 24.9, label: 'BMI' },
  systolic: { max: 120, label: 'Systolic Blood Pressure' },
  diastolic: { max: 80, label: 'Diastolic Blood Pressure' },
  glucose: { max: 99, label: 'Glucose' },
  cholesterol: { max: 200, label: 'Cholesterol' },
  heartRate: { max: 100, label: 'Heart Rate' },
};

// A few past assessments so Dashboard / History / Charts have something to show.
export const mockHistory = [
  {
    id: 1,
    date: '2026-05-02',
    age: 34,
    gender: 'Female',
    bmi: 22.4,
    systolic: 118,
    diastolic: 76,
    glucose: 92,
    cholesterol: 180,
    heartRate: 72,
    risk: 'LOW',
  },
  {
    id: 2,
    date: '2026-06-14',
    age: 34,
    gender: 'Female',
    bmi: 23.1,
    systolic: 124,
    diastolic: 82,
    glucose: 101,
    cholesterol: 205,
    heartRate: 78,
    risk: 'MODERATE',
  },
  {
    id: 3,
    date: '2026-07-20',
    age: 34,
    gender: 'Female',
    bmi: 26.8,
    systolic: 138,
    diastolic: 89,
    glucose: 112,
    cholesterol: 215,
    heartRate: 85,
    risk: 'HIGH',
  },
  {
    id: 4,
    date: '2026-08-18',
    age: 34,
    gender: 'Female',
    bmi: 25.2,
    systolic: 129,
    diastolic: 84,
    glucose: 104,
    cholesterol: 198,
    heartRate: 80,
    risk: 'MODERATE',
  },
];
