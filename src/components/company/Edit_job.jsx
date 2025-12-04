import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Edit_job() {
  
    const {id} = useParams();
    console.log(id,"aaaaaaaaaaaaa")
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [requirements, setRequirements] = useState('')
    const [vaccancy, setVaccancy] = useState('')
    const [jobtype, setJobtype] = useState('')
    const [deadline, setDeadline] = useState('')
    const navigate =useNavigate();

    useEffect(()=>{
        const fetchJob= async ()=>{


            const response=await axios.post('http://127.0.0.1:8000/myapp/edit_job_get/', { id: id })

                    const job =response.data.obt[0]
                    setTitle(job.title);
                    console.log(response.data.obt,"rrrrrrrrrrrrrrrr")
                    console.log(job.title,"tiiiiiiiiiiiiiii")
                    setDescription(job.description);
                    console.log(job.description,"ddiiiiiiiiiiiiiii")

                    setRequirements(job.requirements);
                    setVaccancy(job.vaccancy);
                    setJobtype(job.jobtype);
                    setDeadline(job.deadline);
        }
        fetchJob();
    },[])


const submit=(e)=>{
    e.preventDefault();
    const userdata={id,title,description,requirements,vaccancy,jobtype,deadline};
    axios.post('http://127.0.0.1:8000/myapp/edit_job/',userdata)
    .then((response)=>{
       if (response.data.task ==='edit'){
        alert("Edit Successfully");
        navigate('/view_job')
       }
    });
}




  return (
    <div>
        <h3>Edit job</h3>
          <form action="" onSubmit={submit}>
                <label htmlFor="">Job title</label>
                <input type="text" name="title" id=""  value={title} onChange={(e) => setTitle(e.target.value)} /><br /><br />
                <label htmlFor="">description</label>
                <input type="text" name="description" id="" value={description} onChange={(e) => setDescription(e.target.value)} /><br /><br />
                <label htmlFor="">requirements</label>
                <input type="text" name="requirements" id="" value={requirements} onChange={(e) => setRequirements(e.target.value)} /><br /><br />
                <label htmlFor="">Vaccancy</label>
                <input type="text" name="vaccancy" id="" value={vaccancy} onChange={(e) => setVaccancy(e.target.value)} /><br /><br />
                <label htmlFor="">Job type</label>
                <input type="text" name="jobtype" id="" value={jobtype} onChange={(e) => setJobtype(e.target.value)} /><br /><br />
                <label htmlFor="">deadline</label>
                <input type="date" name="deadline" id="" value={deadline} onChange={(e) => setDeadline(e.target.value)} /> <br /><br />
                <button type='submit'>Submit</button>
                </form>
    </div>
  )
}

export default Edit_job