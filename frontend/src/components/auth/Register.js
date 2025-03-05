import React, { useState, useContext, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Register = () => {
  const { register, isAuthenticated, error, clearError } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    password2: ''
  });
  
  const [alert, setAlert] = useState(null);
  
  useEffect(() => {
    if (error) {
      setAlert(error);
      clearError();
    }
  }, [error, clearError]);
  
  const { username, password, password2 } = formData;
  
  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const onSubmit = async e => {
    e.preventDefault();
    
    if (password !== password2) {
      setAlert('Passwords do not match');
    } else {
      const success = await register({
        username,
        password
      });
      
      if (!success) {
        setAlert('Registration failed. Username may already be taken.');
      }
    }
  };
  
  // Redirect if registered
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }
  
  return (
    <div className="form-container">
      <h1 className="text-center">Sign Up</h1>
      <p className="lead text-center">
        Create Your Account
      </p>
      
      {alert && (
        <div className="alert alert-danger">
          {alert}
        </div>
      )}
      
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            name="username"
            value={username}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={password}
            onChange={onChange}
            minLength="6"
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            name="password2"
            value={password2}
            onChange={onChange}
            minLength="6"
            required
          />
        </div>
        <input type="submit" className="btn btn-primary" value="Register" />
      </form>
      <p className="my-1">
        Already have an account? <Link to="/login">Sign In</Link>
      </p>
    </div>
  );
};

export default Register;