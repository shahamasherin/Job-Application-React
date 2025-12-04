import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './View_job_user.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useParams } from 'react-router-dom';
import User_nav from './User_nav';

function View_job_user() {
    const { id } = useParams();
    const [job, setJob] = useState([]);
    const [search, setSearch] = useState(' ');

    useEffect(() => {
        const fetchData = async () => {
            const lid = sessionStorage.getItem('lid')
            const response = await axios.post('http://127.0.0.1:8000/myapp/user_view_job/', { lid: lid });
            setJob(response.data.data);
        }
        fetchData();
    }, []);

    // const filteredJobs = job.filter((item) =>
    //     Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
    // )

    const subscription = (id) => {

        const lid = sessionStorage.getItem('lid')
        const userdata = {

            lid: lid,
            id: id
        }
        axios.post('http://127.0.0.1:8000/myapp/subscription/', userdata)
            .then((response) => {
                console.log(response.data.task, "task")
                if (response.data.task === "ok") {
                    alert("Subscribed Successfully");
                } else {
                    alert(response.data.message || "Subscription failed");
                }
            })
            .catch((error) => {
                console.error("Error:", error);
                alert("Something went wrong");
            });

    }


    const filtered_job = job.filter((item) =>
        Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
    );



    return (
        <>
        <User_nav/>
      
        <div className="container job-container">
            <h3 className="title text-center">Job Opportunities</h3>

            <input type="text"  name="" id=""   placeholder='Search Jobs...' onChange={(e) => setSearch(e.target.value)} />
            <br /><br />



            <div className="row">
                {filtered_job.length === 0 ? (
                    <div className="col-12 text-center">
                        <p className="no-requests">No job requests found</p>
                    </div>
                ) : (
                    filtered_job.map((c, index) => (
                        <div className="col-6 col-sm-4 col-md-3 col-lg-2 mb-4" key={index}>
                            <div className="job-card p-3">
                                <h4 className="job-title">{c.title}</h4>
                                <p><strong>Company:</strong> {c.company}</p>
                                <p><strong>Description:</strong> {c.description}</p>
                                <p><strong>Requirements:</strong> {c.requirements}</p>
                                <p><strong>Vacancy:</strong> {c.vaccancy}</p>
                                <p><strong>Location:</strong> {c.location}</p>
                                <p><strong>Job Type:</strong> {c.jobtype}</p>
                                <p><strong>Deadline:</strong> {c.deadline}</p>

                                {c.applied_status ? (
                                    <Link to={`/track_applications/${c.id}`} className="btn btn-success w-100 mt-2">
                                        Track Application
                                    </Link>
                                ) : (
                                    <Link to={`/apply_job/${c.id}`} className="btn btn-primary w-100 mt-2">
                                        Apply
                                    </Link>
                                )}

                                <button
                                    className="btn btn-success w-100 mt-2"
                                    disabled={c.subscription_status === "subscribed"}
                                    onClick={() => subscription(c.id)}
                                >
                                    {c.subscription_status === "subscribed" ? "Subscribed" : "Subscribe"}
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>
          </>
    );
}

export default View_job_user;
