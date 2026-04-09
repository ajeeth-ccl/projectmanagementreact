import React, { useEffect, useState } from "react";
import Pagination from "../components/Pagination";
import Search from "../components/Search";

export default function Reports() {
  const [logs, setLogs] = useState([]);
  const[page,setPage] = useState(1)
  const[total,setTotal]=useState(0)
  const[search,setSearch] = useState("")
  const limit = 5

  const token = localStorage.getItem("token");
    const fetchLogs = async()=>{
      if(!token)return

     const res =   await fetch(`http://localhost:5000/logs?page=${page}&limit=${limit}&search=${search}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      const data = await res.json()
 
 setLogs(data.data || [])
 setTotal(data.total || 0)
     } 
  

  useEffect(() => {
 fetchLogs()
  }, [token,page,search]);

 return (
  <div className="report-page">
    <h3>REPORTS</h3>
    <Search value={search}
         onChange={(val)=>{
          setSearch(val)
          setPage(1)
         }}
         placeholder="search Logs"/>

    {logs.length === 0 ? (
      <p>No logs found</p>
    ) : (
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Action</th>
            <th>Data</th>
            <th>Date & Time</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log,index) => (
            <tr key={log._id}>

              <td><b>{log.action}</b></td>

              <td>{JSON.stringify(log.data)}</td>

              <td>
                {new Date(log.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
  
    )}
    <Pagination page={page} setPage={setPage} limit={limit} total={total}/>
  </div>
);
}