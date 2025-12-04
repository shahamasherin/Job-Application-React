
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Company_profile'


function Edit_company_profile() {
    //const [company, setCmpny] = useState({})
    const [company_name, setCompany] = useState('');
    const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    const [place, setPlace] = useState('');
    const [description, setDescription] = useState('');
    const [phone, setPhone] = useState('');
    const [photo, setPhoto] = useState('');
    const [currentPhoto, setCurrentPhoto] = useState('');
    const navigate = useNavigate();

    const img = (e) => {
        setPhoto(e.target.files[0])
    };

    const fetchCompany = async () => {
        const lid = sessionStorage.getItem('lid')
        const userdata = { id: lid }

        console.log(userdata, "userrrrrrrrrrrrrr")
        const response = await axios.post('http://127.0.0.1:8000/myapp/company_profile/', userdata)
    

        console.log(response, "aaaaaaaaaaaa")

        setCompany(response.data.name);
        setEmail(response.data.email);
        setPlace(response.data.place);
        setDescription(response.data.description);
        setPhone(response.data.phone);
        setPhoto(response.data.photo);
        console.log(response.data.photo)

        // setCurrentPhoto(response.data.photo || '');
    }

    useEffect(() => {
        fetchCompany();
    }, [])

        const submit = (e) => {
            e.preventDefault();
            console.log("submittttttttt")

        const lid = sessionStorage.getItem('lid')

        const data = new FormData();
        data.append('id',lid)
        data.append('company_name', company_name);
        data.append('email', email);
      
        data.append('place', place);
        data.append('description', description);
        data.append('phone', phone);
        data.append('photo', photo);

        axios.post('http://127.0.0.1:8000/myapp/edit_company_profile/', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
          .then((response) => {
            if (response.data.task === 'edited') {
              alert("Edited successfully");
              navigate('/company_home');
            }
            // } else {
            //   alert("Edit failed");
            // }
          })
          .catch((error) => {
            console.error("Error:", error);
            alert("An error occurred during edit.");
          });
      };


    return (
        <div className="company-register-container">
            <div className="company-register-box">

                <h3>Register Company</h3>

                <form  onSubmit={submit} encType='multipart/form-data'>
                    <label>Company Name:</label>
                    <input type="text"  value={company_name} onChange={(e) => setCompany(e.target.value)} required />

                    <label>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

                   
                    <label>Place:</label>
                    <input type="text" value={place} onChange={(e) => setPlace(e.target.value)} required />

                    <label>Description:</label>
                    <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />

                    <label>Phone:</label>
                    <input type="number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    
    
                    <label>Photo:</label>
                    <img src={`http://127.0.0.1:8000/${photo}`} alt="" />
                    <input type="file" onChange={img} />

                    <button type="submit">Update</button>
                </form>


            </div>
        </div>
    )
}

export default Edit_company_profile