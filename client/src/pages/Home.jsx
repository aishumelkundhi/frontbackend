import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="hero-section">
          <h1 className="hero-title">
            Full-Stack Authentication
          </h1>
          <p className="hero-subtitle">
            A complete authentication system built with React.js, Node.js, Express.js, 
            MongoDB, and JWT. Features secure registration, login, protected routes, 
            and modern UI design.
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">🔐</span>
              <span>Secure JWT Auth</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🍪</span>
              <span>HTTP-only Cookies</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔒</span>
              <span>Bcrypt Password Hashing</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎨</span>
              <span>Modern Responsive UI</span>
            </div>
          </div>

          <div className="hero-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="hero-button primary">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/register" className="hero-button primary">
                  Get Started
                </Link>
                <Link to="/login" className="hero-button secondary">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="tech-stack">
          <h3>Built With</h3>
          <div className="tech-items">
            <span className="tech-item">React.js</span>
            <span className="tech-item">Node.js</span>
            <span className="tech-item">Express.js</span>
            <span className="tech-item">MongoDB</span>
            <span className="tech-item">Mongoose</span>
            <span className="tech-item">JWT</span>
            <span className="tech-item">Bcrypt</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
