import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../services/api';
import RiskBadge from '../components/RiskBadge';

function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      const data = await getHistory();
      setHistory(data);
      setLoading(false);
    };

    loadHistory();
  }, []);

  const handleView = (item) => {
    navigate('/result', { state: { result: item } });
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>Assessment History</h1>
        <p>All of your previous health assessments in one place.</p>
      </div>

      <div className="card table-wrapper">
        {loading ? (
          <p>Loading history...</p>
        ) : history.length === 0 ? (
          <p>You have no assessments yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>BMI</th>
                <th>Blood Pressure</th>
                <th>Glucose</th>
                <th>Cholesterol</th>
                <th>Risk</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.bmi}</td>
                  <td>
                    {item.systolic}/{item.diastolic}
                  </td>
                  <td>{item.glucose}</td>
                  <td>{item.cholesterol}</td>
                  <td>
                    <RiskBadge risk={item.risk} />
                  </td>
                  <td>
                    <button className="btn btn-outline" onClick={() => handleView(item)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default History;
