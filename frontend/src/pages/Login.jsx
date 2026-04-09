import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

function Login({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/login', {
        username,
        password
      });

      if (response.data.success) {
        onLogin(response.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/register', {
        username,
        password,
        email,
        name,
        role: 'student'
      });

      if (response.data.success) {
        setSuccess('Account created successfully! Signing you in now...');
        onLogin(response.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoLogin = (user) => {
    const demos = {
      admin: { username: 'admin', password: 'admin123' },
      john: { username: 'john', password: 'john123' },
      jane: { username: 'jane', password: 'jane123' }
    };
    const creds = demos[user];
    setUsername(creds.username);
    setPassword(creds.password);
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <h1>📚 Course Scheduler</h1>
            <p>Advanced Course Selection Platform</p>
          </div>

          <div className="auth-toggle">
            <button
              type="button"
              className={`toggle-btn ${!isSignUp ? 'active' : ''}`}
              onClick={() => {
                setIsSignUp(false);
                setError('');
                setSuccess('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`toggle-btn ${isSignUp ? 'active' : ''}`}
              onClick={() => {
                setIsSignUp(true);
                setError('');
                setSuccess('');
              }}
            >
              Sign Up
            </button>
          </div>

          {!isSignUp ? (
            // Sign In Form
            <form onSubmit={handleSignIn} className="login-form">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  disabled={isLoading}
                  required
                />
              </div>

              {error && <div className="error-alert">{error}</div>}
              {success && <div className="success-alert">{success}</div>}

              <button type="submit" disabled={isLoading} className="login-btn">
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="switch-auth">
                <span>Don't have an account?</span>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setIsSignUp(true);
                    setError('');
                    setSuccess('');
                  }}
                >
                  Create one now
                </button>
              </div>
            </form>
          ) : (
            // Sign Up Form
            <form onSubmit={handleSignUp} className="login-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  disabled={isLoading}
                  required
                />
              </div>

              {error && <div className="error-alert">{error}</div>}
              {success && <div className="success-alert">{success}</div>}

              <button type="submit" disabled={isLoading} className="login-btn">
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}

          {!isSignUp && (
            <div className="demo-section">
              <p className="demo-title">Demo Accounts</p>
              <div className="demo-buttons">
                <button
                  type="button"
                  onClick={() => demoLogin('admin')}
                  className="demo-btn admin-demo"
                >
                  👤 Admin Account
                </button>
                <button
                  type="button"
                  onClick={() => demoLogin('john')}
                  className="demo-btn student-demo"
                >
                  👨‍🎓 John (Student)
                </button>
                <button
                  type="button"
                  onClick={() => demoLogin('jane')}
                  className="demo-btn student-demo"
                >
                  👩‍🎓 Jane (Student)
                </button>
              </div>
              <p className="demo-hint">Click any button above to auto-fill credentials, then click Sign In</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
