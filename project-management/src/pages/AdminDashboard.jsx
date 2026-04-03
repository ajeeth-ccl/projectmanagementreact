import { useState,useEffect } from "react";
import CreateUserForm from "../components/CreateUserForm";
// import LogsTable from "../components/LogsTable";

export default function AdminDashboard(){
    // const[logs,setLogs] = useState([])

    // const fetchLogs = async ()=>{
    //     const token = localStorage.getItem("token")
    //     const res =  await fetch("http://localhost:5000/admin/logs",{
    //         headers: {"Authorization": `Bearer ${token}`}
    //     })
    //     const data = await  res.json()
    //     setLogs(data)

    // }
    // useEffect(()=>{
    //     fetchLogs()
    // },[])
    return(
        <div>
            <h1>Admin dashboard</h1>
            <section>
                <h2>CreateUser</h2>
                <CreateUserForm/>
              </section>
              
            {/* <section>
                <h2>Logs</h2>
             <LogsTable logs={logs}/>
              </section> */}

        </div>
    )


}