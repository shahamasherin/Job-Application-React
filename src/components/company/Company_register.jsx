import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Register_company.css';

function Company_register() {
  const [company_name, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [place, setPlace] = useState('');
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [photo, setPhoto] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('company_name', company_name);
    data.append('email', email);
    data.append('password', password);
    data.append('place', place);
    data.append('description', description);
    data.append('phone', phone);
    data.append('photo', photo);

    axios.post('http://127.0.0.1:8000/myapp/company_register/', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
      .then((response) => {
        if (response.data.task === 'ok') {
          alert("Registered successfully");
          navigate('/login');
        } else {
          alert("Registration failed");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("An error occurred during registration.");
      });
  };

  const img = (e) => {
    setPhoto(e.target.files[0]);
  };

  return (
    <div className="company-register-container">
      <div className="company-register-box">
        <h3>Register Company</h3>
        <form onSubmit={submit} encType='multipart/form-data'>
          <label>Company Name:</label>
          <input type="text" onChange={(e) => setCompany(e.target.value)} required />

          <label>Email:</label>
          <input type="email" onChange={(e) => setEmail(e.target.value)} required />

          <label>Password:</label>
          <input type="password" onChange={(e) => setPassword(e.target.value)} required />

          <label>Place:</label>
          <input type="text" onChange={(e) => setPlace(e.target.value)} required />

          <label>Description:</label>
          <input type="text" onChange={(e) => setDescription(e.target.value)} required />

          <label>Phone:</label>
          <input type="number" onChange={(e) => setPhone(e.target.value)} required />

          <label>Photo:</label>
          <input type="file" onChange={img} required />

          <button type="submit">Register</button>
        </form>

        <div className="back-login">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Company_register;
