import React, { useState } from 'react';
import './RegistrationForm.css';
import regBg from '../../../assets/images/reg-bg.jpg';
import { api } from '../../../api/api';

const RegistrationForm = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Валидация
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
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

    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      console.log('📝 Starting registration for:', email);
      
      const result = await api.registration(email, name, password);
      
      console.log('📝 Registration response:', result);
      
      if (result.success) {
        setMessage('Registration successful! Logging you in...');
        
        // Автоматический вход
        const loginResult = await api.login(email, password);
        
        console.log('🔐 Auto-login response:', loginResult);
        
        if (loginResult.success && loginResult.data) {
          // ✅ ПРОСТО СОХРАНЯЕМ ДАННЫЕ ОТ СЕРВЕРА
          localStorage.setItem('user', JSON.stringify(loginResult.data));
          
          console.log('💾 User saved after registration:', loginResult.data);
          
          setTimeout(() => {
            window.location.href = '/';
          }, 1500);
        } else {
          setMessage('Registration successful but auto-login failed. Please login manually.');
        }
      } else {
        const errorMessage = result.error?.message || '';
        
        if (errorMessage.includes('already exists') || errorMessage.includes('duplicate')) {
          setMessage('User with this email already exists');
        } else {
          setMessage('Registration failed: ' + errorMessage);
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
    <div className="registration-form">
      <div className="form-left">
        <div 
          className="form-background"
          style={{ backgroundImage: `url(${regBg})` }}
        >
          <h1 className="form-title">Registration</h1>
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
          
          <form className="auth-form" onSubmit={handleRegistration}>
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Full Name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            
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
                minLength={6}
              />
            </div>
            
            <div className="form-group">
              <input 
                type="password" 
                placeholder="Confirm Password"
                className="form-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {message && (
              <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}
            
            <button 
              type="submit" 
              className={`register-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register'}
            </button>

            <div className="signup-link">
              Already have an account? <a href="/login">Login</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;