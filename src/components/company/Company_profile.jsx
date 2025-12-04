import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Company_profile.css'
import { FaEdit } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom';


function Company_profile() {
    const [company, setCompany] = useState({})
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCompany = async () => {
            const lid = sessionStorage.getItem('lid')
            const userdata = { id: lid }
            console.log(userdata, 'iddddddddddd')

            const response = await axios.post('http://127.0.0.1:8000/myapp/company_profile/', userdata)
            setCompany(response.data)
        }

        fetchCompany()
    }, [])

    if (!company.name) {
        return <p className="loading-text">Loading company profile...</p>
    }

    return (
        <div className="company-profile-page">
            <div className="company-profile-card">
                <div className="profile-header">
                    <h3>Company Profile</h3>
                    <button className="edit-btn" onClick={() => navigate('/edit_company_profile')}>
                        <FaEdit size={20} />
                    </button>
                </div>






                <div className="profile-body">
                    <img
                        src={`http://127.0.0.1:8000/${company.photo}`}
                        alt="Company"
                        className="company-photo"
                    />
                    <div className="profile-info">
                        <p><strong>Name:</strong> {company.name}</p>
                        <p><strong>Place:</strong> {company.place}</p>
                        <p><strong>Phone:</strong> {company.phone}</p>
                        <p><strong>Description:</strong> {company.description}</p>
                        <p><strong>Email:</strong> {company.email}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Company_profile
