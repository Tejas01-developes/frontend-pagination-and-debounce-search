import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Iterms = () => {
    const[data,setdata]=useState([]);
    const[page,setpage]=useState(1);
    const[srcdata,setsrcdata]=useState("")


    const limit=5;
    useEffect(()=>{
        const getdata=async()=>{
            const dataurl=await axios.get(`http://localhost:3000/apis/get?page=${page}&limit=${limit}`)
            if(dataurl.data.success){
                console.log(dataurl.data.data)
                setdata(dataurl.data.data);
            }
        }
        getdata();
    },[page])


useEffect(()=>{
const timer=setTimeout(()=>{
const getdata=async()=>{
    const payload={
        search:srcdata
    }
    const response=await axios.post("http://localhost:3000/apis/live",payload);
    if(response.data.success){
        setdata(response.data.data)
    }
}
getdata()
},500)
return ()=> clearTimeout(timer)
},[srcdata])


   
  return (
    <div>
        <input type="search" name='search' value={srcdata} onChange={(e)=>setsrcdata(e.target.value)} placeholder='Search iterm' />
        <button>Search</button>
    {
        data.map((i,k)=>(
            <div key={k}>
                <h3>{i.id}</h3>
                <h3>{i.name}</h3>
            </div>
        ))
        
    }
    <button onClick={()=>setpage(page - 1)} disabled={page === 1}>prev</button>
        <button onClick={()=>setpage(page + 1)}>next</button>
    </div>
  )
}

export default Iterms
