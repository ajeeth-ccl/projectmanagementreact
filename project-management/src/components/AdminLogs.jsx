import React from "react";
import { useState,useEffect } from "react";

export default function AdminLogs(){
    const [logs,setLogs] = useState([])
useEffect(()=>{
    const fetchLogs = async ()=>{
 const token  = localStorage.getItem("token")
 const res = await fetch("http://localhost:5000/admin/logs",{
    headers:{
        Authorization : `Bearer ${token}`
    }
    
 })
 const data = await res.json()
 
 setLogs(data)
    }
    fetchLogs()
},[])


return(
    <div className="project-page">
        <h1>Logs</h1>
        <table  border="1" cellPadding="8" cellSpacing="0">
            <thead>
            <tr>
            <th>#</th>
            <th>Action</th>
            <th>Data</th>
            <th>User ID</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{log.action}</td>
              <td>{JSON.stringify(log.data)}</td>
              <td>{log.userId}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
        </table>
    </div>
)
}