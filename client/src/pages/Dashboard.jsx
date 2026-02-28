import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout, getProfile, loading: authLoading } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const result = await getProfile();
      
      if (result.success) {
        setProfileData(result.user);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Show loading state
  if (loading || authLoading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h2>Error Loading Dashboard</h2>
            <p>{error}</p>
            <button onClick={fetchProfile} className="retry-button">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const displayUser = profileData || user;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-welcome">
            Welcome back, <strong>{displayUser?.username}</strong>!
          </p>
        </div>

        <div className="dashboard-grid">
          {/* Profile Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-icon">👤</div>
              <h2 className="card-title">Profile Information</h2>
            </div>
            <div className="card-content">
              <div className="info-row">
                <span className="info-label">Username:</span>
                <span className="info-value">{displayUser?.username}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">{displayUser?.email}</span>
              </div>
              {displayUser?.createdAt && (
                <div className="info-row">
                  <span className="info-label">Member Since:</span>
                  <span className="info-value">
                    {new Date(displayUser.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Security Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-icon">🔒</div>
              <h2 className="card-title">Account Security</h2>
            </div>
            <div className="card-content">
              <div className="security-status">
                <div className="status-badge success">
                  <span className="status-icon">✓</span>
                  <span>Account is secure</span>
                </div>
              </div>
              <p className="security-text">
                Your account is protected with JWT authentication and HTTP-only cookies.
              </p>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-icon">⚡</div>
              <h2 className="card-title">Quick Actions</h2>
            </div>
            <div className="card-content">
              <div className="action-buttons">
                <button onClick={fetchProfile} className="action-button secondary">
                  Refresh Profile
                </button>
                <button onClick={handleLogout} className="action-button danger">
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-icon">📊</div>
              <h2 className="card-title">Account Stats</h2>
            </div>
            <div className="card-content">
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-value">Active</span>
                  <span className="stat-label">Status</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">JWT</span>
                  <span className="stat-label">Auth Method</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">Secure</span>
                  <span className="stat-label">Connection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
