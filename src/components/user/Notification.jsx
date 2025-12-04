import axios from "axios";
import React, { useEffect, useState } from "react";
import './Notification.css'

function Notification() {
    const [notif, setNotif] = useState([]);

    useEffect(() => {
        const fetchdata = async () => {
            const lid = sessionStorage.getItem("lid");
            const userdata = { lid };

            const response = await axios.post(
                "http://127.0.0.1:8000/myapp/get_new_jobs/",
                userdata
            );

            setNotif(response.data.data);
        };

        fetchdata();
    }, []);

    return (
       <div className="notification-container">
  <h3 className="notification-heading">Notifications</h3>
  {notif.length === 0 && <p className="no-notifications">No new notifications</p>}
  {notif.map((item) => (
    <div key={item.id} className="notification-card">
      <h4 className="job-title">{item.job}</h4>
      <p><strong>Description:</strong> {item.description}</p>
      <p><strong>Requirements:</strong> {item.requirements}</p>
      <p><strong>Vacancy:</strong> {item.vaccancy}</p>
      <p><strong>Location:</strong> {item.location}</p>
      <p><strong>Job Type:</strong> {item.job_type}</p>
      <p><strong>Deadline:</strong> {item.deadline}</p>
    </div>
  ))}
</div>

    );

}

export default Notification;
