import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const submit = (e) => {
        e.preventDefault();

        const userdata = { username, password };

        axios
            .post('http://127.0.0.1:8000/myapp/all_login/', userdata)
            .then((response) => {
                const login = response.data.res;
                const lid = login;
                sessionStorage.setItem('lid', String(lid));

                if (response.data.task === 'admin ok') {
                    navigate('/admin_home');
                } else if (response.data.task === 'user ok') {
                    navigate('/user_home');
                } else if (response.data.task === 'company ok') {
                    navigate('/company_home');
                }
                else if (response.data.task === 'rejected') {
                    alert('rejected')
                }
                else if (response.data.task === 'Not approved') {
                    alert('Not Approved')
                }

                else {
                    alert('Not reg');
                }
            })
            .catch((error) => {
                console.error('Error occurred:', error);
                alert('An error occurred while logging in');
            });
    };


    const goToUserSignup = () => navigate('/');
    const goToCompanySignup = () => navigate('/company_register');

    return (
        <div className="login-container">
            <div className="login-box">
                <h3>Login</h3>
                <form onSubmit={submit}>
                    <label>Username:</label>
                    <input
                        type="text"
                        value={username}
                        placeholder="Enter your username"
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        placeholder="Enter your password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>
                </form>

                <div className="signup-section">
                    <div className='forgot'>

                        <Link to="/forgot_password">
                            <p><b>Forgotten Password</b></p>
                        </Link>

                    </div>
                    <p>Don’t have an account?</p>
                    <div className="signup-buttons">
                        <button onClick={goToUserSignup} className="signup-btn">
                            Register as User
                        </button>
                        <button onClick={goToCompanySignup} className="signup-btn">
                            Register as Company
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
