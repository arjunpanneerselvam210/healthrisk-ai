import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitAssessment } from '../services/api';

const initialForm = {
  age: '',
  gender: 'Male',
  height: '', // cm
  weight: '', // kg
  systolic: '',
  diastolic: '',
  glucose: '',
  cholesterol: '',
  heartRate: '',
};

function HealthAssessment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // BMI is calculated live as the user types height/weight.
  const bmi = useMemo(() => {
    const heightCm = parseFloat(formData.height);
    const weightKg = parseFloat(formData.weight);

    if (!heightCm || !weightKg) return null;

    const heightM = heightCm / 100;
    return (weightKg / (heightM * heightM)).toFixed(1);
  }, [formData.height, formData.weight]);

  const validate = () => {
    const requiredFields = [
      'age',
      'height',
      'weight',
      'systolic',
      'diastolic',
      'glucose',
      'cholesterol',
      'heartRate',
    ];

    const newErrors = {};
    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = 'Required';
      }
    });

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    // Convert all numeric fields from string to number before sending.
    const payload = {
      age: Number(formData.age),
      gender: formData.gender,
      height: Number(formData.height),
      weight: Number(formData.weight),
      systolic: Number(formData.systolic),
      diastolic: Number(formData.diastolic),
      glucose: Number(formData.glucose),
      cholesterol: Number(formData.cholesterol),
      heartRate: Number(formData.heartRate),
    };

    try {
      // This currently calls a mock function in services/api.js.
      // Later it will call the real Spring Boot backend instead.
      const result = await submitAssessment(payload);
      navigate('/result', { state: { result } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>Health Assessment</h1>
        <p>Fill in your personal and health details to get your risk result.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ marginTop: 0 }}>Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                id="age"
                type="number"
                name="age"
                className="form-control"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 35"
              />
              {errors.age && <div className="form-error">{errors.age}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                className="form-control"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="height">Height (cm)</label>
              <input
                id="height"
                type="number"
                name="height"
                className="form-control"
                value={formData.height}
                onChange={handleChange}
                placeholder="e.g. 170"
              />
              {errors.height && <div className="form-error">{errors.height}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                id="weight"
                type="number"
                name="weight"
                className="form-control"
                value={formData.weight}
                onChange={handleChange}
                placeholder="e.g. 68"
              />
              {errors.weight && <div className="form-error">{errors.weight}</div>}
            </div>
          </div>

          {bmi && (
            <div className="explanation-box">
              Calculated BMI: <strong>{bmi}</strong>
            </div>
          )}
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ marginTop: 0 }}>Health Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="systolic">Systolic Blood Pressure</label>
              <input
                id="systolic"
                type="number"
                name="systolic"
                className="form-control"
                value={formData.systolic}
                onChange={handleChange}
                placeholder="e.g. 120"
              />
              {errors.systolic && <div className="form-error">{errors.systolic}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="diastolic">Diastolic Blood Pressure</label>
              <input
                id="diastolic"
                type="number"
                name="diastolic"
                className="form-control"
                value={formData.diastolic}
                onChange={handleChange}
                placeholder="e.g. 80"
              />
              {errors.diastolic && <div className="form-error">{errors.diastolic}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="glucose">Glucose (mg/dL)</label>
              <input
                id="glucose"
                type="number"
                name="glucose"
                className="form-control"
                value={formData.glucose}
                onChange={handleChange}
                placeholder="e.g. 90"
              />
              {errors.glucose && <div className="form-error">{errors.glucose}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="cholesterol">Cholesterol (mg/dL)</label>
              <input
                id="cholesterol"
                type="number"
                name="cholesterol"
                className="form-control"
                value={formData.cholesterol}
                onChange={handleChange}
                placeholder="e.g. 180"
              />
              {errors.cholesterol && <div className="form-error">{errors.cholesterol}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="heartRate">Heart Rate (bpm)</label>
              <input
                id="heartRate"
                type="number"
                name="heartRate"
                className="form-control"
                value={formData.heartRate}
                onChange={handleChange}
                placeholder="e.g. 72"
              />
              {errors.heartRate && <div className="form-error">{errors.heartRate}</div>}
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Assessment'}
        </button>
      </form>
    </div>
  );
}

export default HealthAssessment;
