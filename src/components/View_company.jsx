import axios from "axios";
import React, { useEffect, useState } from "react";
import "./View_company.css"; // ✅ link CSS file

function View_company() {
  const [company, setCompany] = useState([]);

  const fetchCompany = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/myapp/view_company/");
      setCompany(response.data.task);
      console.log(response.data,"hhhhhhhhh")
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  useEffect(() => {
    fetchCompany();
  }, []);

  const acceptt = async (id) => {
    const userData = { lid: id };
    await axios.post("http://127.0.0.1:8000/myapp/accept_company/", userData);
    fetchCompany(); 
  };

  const rejectt = async (id) => {
    const userData = { lid: id };
    await axios.post("http://127.0.0.1:8000/myapp/reject_company/", userData);
    fetchCompany();
  };

  return (
    <div className="view-company-container">
      <h3>Company Verification</h3>

      <table className="company-table">
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Place</th>
            <th>Phone</th>
             <th>Email</th>
            <th>Description</th>
            <th>Photo</th>
            <th>Status / Action</th>
          </tr>
        </thead>

        <tbody>
          {company.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.place}</td>
              <td>{c.phone}</td>
              <td>{c.email}</td>
              <td>{c.description}</td>
              <td>
                <img
                  src={`http://127.0.0.1:8000/${c.photo}`}
                  alt=""
                  className="company-photo"
                />
              </td>
              <td>
                {c.status === "approved" ? (
                  <span className="status approved">Approved</span>
                ) : c.status === "rejected" ? (
                  <span className="status rejected">Rejected</span>
                ) : (
                  <>
                    <button className="btn accept" onClick={() => acceptt(c.id)}>
                      Accept
                    </button>
                    <button className="btn reject" onClick={() => rejectt(c.id)}>
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default View_company;
