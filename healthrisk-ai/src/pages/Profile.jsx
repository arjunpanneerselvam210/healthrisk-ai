import { useEffect, useState } from 'react';
import { getProfile } from '../services/api';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      const data = await getProfile();
      setProfile(data);
      setLoading(false);
    };

    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="container section">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="page-header">
        <h1>Profile</h1>
        <p>Your account information.</p>
      </div>

      <div className="card" style={{ maxWidth: 420 }}>
        <div className="form-group">
          <label>Name</label>
          <div className="form-control" style={{ backgroundColor: '#f8fafc' }}>
            {profile.name}
          </div>
        </div>

        <div className="form-group">
          <label>Email</label>
          <div className="form-control" style={{ backgroundColor: '#f8fafc' }}>
            {profile.email}
          </div>
        </div>

        <div className="form-group">
          <label>Number of Assessments</label>
          <div className="form-control" style={{ backgroundColor: '#f8fafc' }}>
            {profile.assessmentsCount}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
