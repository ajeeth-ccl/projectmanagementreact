import React from "react";
import { useState,useEffect } from "react";
import Pagination from "./Pagination";
import Search from "./Search";

export default function AdminLogs(){
    const [logs,setLogs] = useState([])
    const [page,setPage] = useState(1)
    const [ total,setTotal] =  useState(0)
    const[search,setSearch] = useState("")

    const limit = 5
    
 const fetchLogs = async ()=>{
 const token  = localStorage.getItem("token")
 const res = await fetch(`http://localhost:5000/admin/logs?page=${page}&limit=${limit}&search=${search}`,{
    headers:{
        Authorization : `Bearer ${token}`
    }
    
 })
 const data = await res.json()
 
 setLogs(data.data)
 setTotal(data.total)
    }


useEffect(()=>{
   fetchLogs()
},[page,search])


return(
    <div className="project-page">
        <h1>Logs</h1>
        <Search value={search}
                onChange={(val)=>{setSearch(val)
                  setPage(1)
                }}
                placeholder="Search Logs"/>
        <div className="table-container">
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
              <td>{(page-1)*limit+index+1}</td>
              <td>{log.action}</td>
              <td>{JSON.stringify(log.data)}</td>
              <td>{log.userId}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
        </table>
        </div>
      
        <Pagination page={page} setPage={setPage} limit={limit} total={total}/>
    </div>
)
}