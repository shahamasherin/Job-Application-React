import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './View_request_job.css';
import Company_nav from './Company_nav';

function View_request_job() {
    const [job, setJob] = useState([]);
    const [search,setSearch] = useState('')

    const fetchdata = async () => {
        const lid = sessionStorage.getItem('lid');
        const response = await axios.post('http://127.0.0.1:8000/myapp/view_job_request/', { lid });
        setJob(response.data.data);
    };

    useEffect(() => {
        // const fetchdata = async () => {
        //     const lid = sessionStorage.getItem('lid');
        //     const response = await axios.post('http://127.0.0.1:8000/myapp/view_job_request/', { lid });
        //     setJob(response.data.data);
        // };
        fetchdata();
    }, []);


    const accept = async (id) => {
        const userData = { id: id };
        const res = await axios.post(
        "http://127.0.0.1:8000/myapp/accept_job_request/",
        userData
    );        alert(res.data.task); 
        fetchdata();
    };

    const reject = async (id) => {
        const userData = { id: id };
        await axios.post("http://127.0.0.1:8000/myapp/reject_job_request/", userData);
        fetchdata();
    };
             
   

    const filteredJobs = job.filter((item) =>
     Object.values(item)
    .join(" ")
    .toLowerCase()
    .includes(search.toLowerCase())
);


    return (
        <>
        <Company_nav/>
        
        <div className="request-container">
            <h3 className="request-heading">Job Requests</h3>

            <input type="text" placeholder='Search Here...' value={search} onChange={(e)=>setSearch(e.target.value)}/>

            <div className="table-card">
                <table className="request-table">
                    <thead>
                        <tr>
                            <th>Job</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Place</th>
                            <th>Age</th>
                            <th>Phone</th>
                            <th>Education</th>
                            <th>Date</th>
                            <th>Notes</th>
                            <th>Resume</th>
                            <th colSpan={2}>verification</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredJobs.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="no-requests">No job requests found</td>
                            </tr>
                        ) : (
                           filteredJobs.map((c, index) => (
                                
                                <tr key={index}>
                                    <td>{c.job}</td>
                                    <td>{c.username}</td>
                                    <td>{c.email}</td>
                                    <td>{c.place}</td>
                                    <td>{c.age}</td>
                                    <td>{c.phone}</td>
                                    <td>{c.education}</td>
                                    <td>{c.date}</td>
                                    <td>{c.notes}</td>
                                    <td>
                                        <a
                                            href={c.resume}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="resume-link"
                                        >
                                            View
                                        </a>
                                    </td>
                                    <td>
                                        {c.status?.toLowerCase() === "approved" ? (

                                            <span className="status approved">Approved</span>
                                        ) : c.status?.toLowerCase() === "rejected" ? (
                                            <span className="status rejected">Rejected</span>
                                        ) : (
                                            <>
                                                <button onClick={() => accept(c.id)}>Accept</button>
                                                <button onClick={() => reject(c.id)}>Reject</button>
                                            </>
                                        )}
                                    </td>


                                </tr>
                                
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
        </>
    );
}

export default View_request_job;
