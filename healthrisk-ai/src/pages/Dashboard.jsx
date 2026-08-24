import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getHistory, getLatestAssessment } from '../services/api';
import StatCard from '../components/StatCard';
import RiskBadge from '../components/RiskBadge';

function Dashboard() {
  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [latestData, historyData] = await Promise.all([
        getLatestAssessment(),
        getHistory(),
      ]);
      setLatest(latestData);
      setHistory(historyData);
      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="container section">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (!latest) {
    return (
      <div className="container section">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>No assessments yet. Complete your first health assessment to see your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Here is a quick summary of your latest health assessment.</p>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="stat-label">Latest Risk Level</div>
        <div style={{ marginTop: 8 }}>
          <RiskBadge risk={latest.risk} />
        </div>
      </div>

      <div className="card-grid">
        <StatCard label="BMI" value={latest.bmi} />
        <StatCard
          label="Blood Pressure"
          value={`${latest.systolic}/${latest.diastolic}`}
          unit="mmHg"
        />
        <StatCard label="Glucose" value={latest.glucose} unit="mg/dL" />
        <StatCard label="Cholesterol" value={latest.cholesterol} unit="mg/dL" />
        <StatCard label="Heart Rate" value={latest.heartRate} unit="bpm" />
      </div>

      <div className="card chart-card">
        <h3 style={{ marginTop: 0 }}>Health Values Over Previous Assessments</h3>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="bmi" name="BMI" stroke="#0f766e" strokeWidth={2} />
            <Line type="monotone" dataKey="glucose" name="Glucose" stroke="#d97706" strokeWidth={2} />
            <Line
              type="monotone"
              dataKey="cholesterol"
              name="Cholesterol"
              stroke="#dc2626"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="heartRate"
              name="Heart Rate"
              stroke="#2563eb"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;
