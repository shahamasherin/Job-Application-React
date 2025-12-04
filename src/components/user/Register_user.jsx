import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Register.css';


function Register_user() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [place, setPlace] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [education, setEducation] = useState('');
  const [photo, setPhoto] = useState(null);
  const [resume, setResume] = useState(null);

  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('username', username);
    data.append('password', password);
    data.append('email', email);
    data.append('place', place);
    data.append('phone', phone);
    data.append('dob', dob);
    data.append('education', education);
    data.append('photo', photo);
    data.append('resume', resume);

    axios.post('http://127.0.0.1:8000/myapp/user_register/', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    
    .then(response => {
      if (response.data.task === 'ok') {
        alert('Registered successfully!');
        navigate('/login');
      } else {
        alert('Registration failed!');
      }
    })
   
  };

  const selectPhoto = (e)=>{
    setPhoto(e.target.files[0])
  };

    const selectResume = (e)=>{
    setResume(e.target.files[0])
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h3>Register as User</h3>
        <form onSubmit={submit} encType='multipart/form-data'>
          <label>Username:</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />

          <label>Password:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <label>Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label>Place:</label>
          <input type="text" value={place} onChange={(e) => setPlace(e.target.value)} />

          <label>DOB:</label>
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />

          <label>Phone:</label>
          <input type="number" value={phone} onChange={(e) => setPhone(e.target.value)} />

          <label>Qualification:</label>
          <input type="text" value={education} onChange={(e) => setEducation(e.target.value)} />

          <label>Photo:</label>
          <input type="file" onChange={selectPhoto} />

          <label>Resume:</label>
          <input type="file" onChange={selectResume} />

          <button type="submit">Register</button>
        </form>

        <div className="back-login">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register_user;
