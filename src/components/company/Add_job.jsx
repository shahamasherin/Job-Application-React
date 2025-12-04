import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Add_job.css'
import Company_nav from './Company_nav';

function Add_job() {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [requirements, setRequirements] = useState('')
    const [location, setLocation] = useState('')
    const [vaccancy, setVaccancy] = useState('')
    const [jobtype, setJobtype] = useState('')
    const [deadline, setDeadline] = useState('')
    const [locationResult, setLocationResult] = useState(null)

    const navigate = useNavigate();

    const detectLocation = () => {
        if (!location) {
            alert("Please enter a location");
            return;
        }

        axios.post("http://127.0.0.1:8000/myapp/detect_location/", { location })
            .then(res => {
                if (res.data.status === "ok") {
                    setLocationResult(res.data);
                } else {
                    alert(res.data.message || "Invalid location");
                }
            })
            .catch(err => console.log(err));
    };

    const submit = (e) => {
        e.preventDefault();
        const lid = sessionStorage.getItem('lid')

        const userdata = {
            title,
            description,
            requirements,
            location,
            vaccancy,
            jobtype,
            deadline,
            lid,
            city: locationResult?.city || "",
            country: locationResult?.country || "",
            latitude: locationResult?.latitude || null,
            longitude: locationResult?.longitude || null,
        };

        axios.post("http://127.0.0.1:8000/myapp/add_job/", userdata)
            .then(response => {
                if (response.data.task === "ok") {
                    alert("Added Successfully");
                    navigate("/view_job");
                }
            });
    };

    return (
        <>
        <Company_nav/>
        
        <div className="addjob-container">
            <div className="job-box">
                <h3>Add Job Listing</h3>

                <form onSubmit={submit}>
                    
                    <label>Job Title</label>
                    <input type="text" onChange={(e) => setTitle(e.target.value)} />

                    <label>Description</label>
                    <input type="text" onChange={(e) => setDescription(e.target.value)} />

                    <label>Requirements</label>
                    <input type="text" onChange={(e) => setRequirements(e.target.value)} />

                    <label>Location</label>
                    <input type="text" onChange={(e) => setLocation(e.target.value)} />

                    <button type="button" className="detect-btn" onClick={detectLocation}>
                        Detect Location
                    </button>

                    {locationResult && (
                        <div className="location-result">
                            <p>✔ Valid location detected</p>
                            <p><strong>City:</strong> {locationResult.city}</p>
                            <p><strong>Country:</strong> {locationResult.country}</p>
                            <p><strong>Coordinates:</strong> {locationResult.latitude}, {locationResult.longitude}</p>
                        </div>
                    )}

                    <label>Vacancy</label>
                    <input type="text" onChange={(e) => setVaccancy(e.target.value)} />

                    <label>Job Type</label>
                    <input type="text" onChange={(e) => setJobtype(e.target.value)} />

                    <label>Deadline</label>
                    <input type="date" onChange={(e) => setDeadline(e.target.value)} />

                    <button type="submit" className="submit-btn">
                        Submit
                    </button>
                </form>
            </div>
        </div>
        </>
    );
}

export default Add_job;
