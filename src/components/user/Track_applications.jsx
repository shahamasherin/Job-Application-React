import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Track_applications() {
    // const [date,setDate] =useState('')
    // const[status,setStatus] =useState('')
    // const [updated_time,setUpdated] = useState('')
    const {id}= useParams ();
    const [track,setTrack]=useState([])

    useEffect(()=>{
       const fetchdata =async ()=>{
        const lid=sessionStorage.getItem('lid')
        const  userdata={lid:lid,id:id}
        const response = await axios.post('http://127.0.0.1:8000/myapp/track_applications/',userdata)
        setTrack(response.data.data)

       }
       fetchdata();

    },[])

  return (
    <div>
        <h3>Updations</h3>
        {track.map((c)=>(
           <div key={c.id}>
            <p>Applied date: {c.applied_date}</p>
            <p>Status:{c.status}</p>
            <p> {c.updated_time}</p>
            </div>
           
        ))}
    </div>
  )
}

export default Track_applications