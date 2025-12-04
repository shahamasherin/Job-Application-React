import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import User_nav from './user/User_nav';
import '../styles/Change_pass.css'; 

function Change_psswrd() {

    const [oldpasword,setOld] = useState('');
    const [newpassword,setNew] = useState('');
    const [confirmpassword,setConfirm] = useState('');
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();

        if (newpassword !== confirmpassword) {
            alert("New password and confirm password don't match!");
            return;
        }

        const user_id = sessionStorage.getItem('lid'); 
        const formData = new FormData();
        formData.append('user_id', user_id);
        formData.append('old', oldpasword);
        formData.append('new', newpassword);

        try {
            const response = await axios.post('http://127.0.0.1:8000/myapp/change_password/', formData);

            if (response.data.task === 'success') {
                alert('Password changed successfully!');
                navigate('/login');
            } else {
                alert(response.data.message || 'Password change failed!');
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong.');
        }
    };

    return (
        <>
            <User_nav/>

            <div className="change-password-container">
                <form className="change-password-form" onSubmit={submit}>
                    <h3 className="form-heading">Change Password</h3>

                    <input 
                        type="password" 
                        placeholder='Enter Current Password' 
                        className="form-input"
                        onChange={(e) => setOld(e.target.value)} 
                    /> 

                    <input 
                        type="password" 
                        placeholder='Enter New Password' 
                        className="form-input"
                        onChange={(e) => setNew(e.target.value)} 
                    />

                    <input 
                        type="password" 
                        placeholder='Confirm Password' 
                        className="form-input"
                        onChange={(e) => setConfirm(e.target.value)} 
                    />

                    <button type='submit' className="form-button">Submit</button>
                </form>
            </div>
        </>
    );
}

export default Change_psswrd;
