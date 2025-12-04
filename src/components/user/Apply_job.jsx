import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function Apply_job() {

    const {id} = useParams();
    const [notes,setNotes] =useState('')
    const navigate=useNavigate();

    const submit =(e)=>{
        e.preventDefault();
        const lid=sessionStorage.getItem('lid')
        const userdata={
            lid:lid,
            id:id,
            notes
        }

        console.log(userdata,"userdataaaaaaaaaaaaa")

         axios.post('http://127.0.0.1:8000/myapp/apply_job/',userdata)
         .then(response =>{
        if (response.data.task === 'ok'){
            alert("Applied Successfully")
            navigate ('/view_job_user')
         }
         })
       

    }


  return (
    <div>
          <h3>Apply Job</h3>
       <form action="" onSubmit={submit}>
       <textarea name="" placeholder='Anything write?...' id="" onChange={(e)=> setNotes(e.target.value)}></textarea>
       <button>Submit</button>
       </form>

    </div>
  )
}

export default Apply_job