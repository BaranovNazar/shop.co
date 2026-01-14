import React, { useState } from 'react';
import './LoginForm.css';
import authBg from '../../../assets/images/log-bg.jpg';
import { api } from '../../../api/api';

const LoginForm = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Валидация
    if (!email.trim() || !password.trim()) {
      setMessage('Please fill in all fields');
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      console.log('🔐 Attempting login for:', email);
      
      const result = await api.login(email, password);
      
      console.log('🔐 Login response:', result);
      
      if (result.success && result.data) {
        // ✅ ПРОСТО СОХРАНЯЕМ ТО ЧТО ПРИШЛО ОТ СЕРВЕРА
        const userData = result.data;
        
        setMessage(`Welcome back, ${userData.name}!`);
        
        // Сохраняем пользователя БЕЗ преобразований
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('user', JSON.stringify(userData));
        
        console.log('💾 User saved:', userData);
        
        // Перенаправление
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        const errorMessage = result.error?.message || '';
        
        if (errorMessage === 'USER_NOT_FOUND' || errorMessage.includes('not found')) {
          setMessage('User with this email not found');
        } else if (errorMessage === 'INVALID_PASSWORD' || errorMessage.includes('password')) {
          setMessage('Invalid password');
        } else {
          setMessage('Login failed: ' + errorMessage);
        }
      }
    } catch (error) {
      console.error('🚨 Connection error:', error);
      setMessage('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form">
      <div className="form-left">
        <div 
          className="form-background"
          style={{ backgroundImage: `url(${authBg})` }}
        >
          <h1 className="form-title">Login</h1>
        </div>
      </div>
      
      <div className="form-right">
        <div className="form-content">
          <div className="user-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Email Address"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            
            <div className="form-group">
              <input 
                type="password" 
                placeholder="Password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            
            <div className="form-options">
              <label className="remember-me">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                />
                <span className="checkmark"></span>
                Remember me
              </label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>
            
            <button 
              type="submit" 
              className={`login-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            {message && (
              <div className={`message ${message.includes('Welcome') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            <div className="signup-link">
              Don't have an account? <a href="/register">Sign up</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;