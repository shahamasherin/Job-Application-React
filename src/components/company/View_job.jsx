import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './View_job.css'
import { useNavigate } from 'react-router-dom'
import Company_nav from './Company_nav';

function View_job() {
    const [job, setJob] = useState([])
    const [search,setSearch] =useState('')
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJob = async () => {
            const lid = sessionStorage.getItem('lid')
            const userData = { id: lid }

            const response = await axios.post('http://127.0.0.1:8000/myapp/view_job/', userData)
            setJob(response.data.obt)
        }     
        fetchJob()
    }, [])


    const delete_job = async (id) => {
        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }
        const response = await axios.post('http://127.0.0.1:8000/myapp/delete_job/', { id: id })
        if (response.data.task === 'delete') {
            alert('delete Succesfully')
           navigate('/view_job');  
        }
    }

    const filterjob =job.filter((item)=>
    Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
    );


    

    return (
        <>
          <Company_nav/>
        <div className="job-container">
          
            <h3 className="job-heading">Job Listings</h3>
            <input type="text" name="" id="" placeholder='Search Jobs..' onChange={(e)=>setSearch(e.target.value)} />

            {filterjob.length === 0 && <p className="no-jobs">No jobs posted yet.</p>}

            {filterjob.map((item) => (
                <div className="job-card" key={item.id}>
                    <h4 className="job-title">{item.title}</h4>
                    <p><strong>Description:</strong> {item.description}</p>
                    <p><strong>Requirements:</strong> {item.requirements}</p>
                    <p><strong>Vacancy:</strong> {item.vaccancy}</p>
                    <p><strong>Location:</strong> {item.location}</p>
                    <p><strong>Job Type:</strong> {item.jobtype}</p>
                    <p><strong>Posted:</strong> {item.posted_date}</p>
                    <p><strong>Deadline:</strong> {item.deadline}</p>
                    <button><a href={`/edit_job/${item.id}`}>Edit</a></button>
                    <button onClick={() => delete_job(item.id)}>Delete</button>
                </div>
            ))}
        </div>
        </>
    )
}

export default View_job
