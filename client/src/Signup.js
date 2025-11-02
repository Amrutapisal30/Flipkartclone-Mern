// // src/components/Signup.js
// import React, { useState } from 'react';
// import axios from 'axios';
// import './Auth.css'; // Optional CSS

// const Signup = () => {
//   const [form, setForm] = useState({ username: '', email: '', password: '' });
//   const [message, setMessage] = useState('');

//   const handleChange = e => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:5001/register', form);
//       setMessage('Registered successfully!');
//       console.log(res.data);
//     } catch (err) {
//       setMessage(err.response.data.message || 'Registration failed');
//     }
//   };

//   return (
//     <div className="auth-container">
//       <h2>Signup</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="username" placeholder="Username" onChange={handleChange} required />
//         <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
//         <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
//         <button type="submit">Sign Up</button>
//       </form>
//       {message && <p className="message">{message}</p>}
//     </div>
//   );
// };

// export default Signup;
import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';  // import Link
import './Auth.css'; // Optional CSS

const Signup = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5001/register', form);
      setMessage('Registered successfully!');
      console.log(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  // Optional inline styles for the login link
  const styles = {
    loginText: {
      marginTop: '15px',
      fontSize: '14px',
      color: '#555',
      textAlign: 'center',
    },
    loginLink: {
      marginLeft: '5px',
      color: '#28a745',
      textDecoration: 'none',
      fontWeight: 'bold',
      cursor: 'pointer',
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p className="message">{message}</p>}

      <p style={styles.loginText}>
        Already have an account?
        <Link to="/login" style={styles.loginLink}>
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;
