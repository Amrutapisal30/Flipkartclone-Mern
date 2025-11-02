import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const adminEmail = "admin@gmail.com";
    const adminPassword = "admin123";

    let name = email.split('@')[0]; // Extract name from email
    name = name.charAt(0).toUpperCase() + name.slice(1); // Capitalize first letter

    const user = {
      name,
      email,
      role: email === adminEmail && password === adminPassword ? "admin" : "user"
    };

    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "admin") {
      navigate('/admin-dashboard');
    } else {
      navigate('/user-dashboard');
    }
  };

  // Inline CSS styles
  const styles = {
    container: {
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      borderRadius: '8px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f9f9f9',
      textAlign: 'center',
    },
    heading: {
      marginBottom: '20px',
      color: '#333',
    },
    input: {
      width: '100%',
      padding: '12px 15px',
      marginBottom: '15px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      fontSize: '16px',
      boxSizing: 'border-box',
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#28a745',
      border: 'none',
      borderRadius: '5px',
      color: 'white',
      fontSize: '18px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      marginBottom: '10px',
    },
    signupText: {
      fontSize: '14px',
      color: '#666',
    },
    signupLink: {
      color: '#28a745',
      textDecoration: 'none',
      marginLeft: '5px',
      fontWeight: 'bold',
      cursor: 'pointer',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          required
          style={styles.input}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
      <p style={styles.signupText}>
        Don't have an account?
        <Link to="/signup" style={styles.signupLink}>
          Sign Up
        </Link>
      </p>
    </div>
  );
}

export default Login;
