import React from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar(){
    const navigate  = useNavigate()
    const role = localStorage.getItem("role")
    const isAdmin = role === "admin"
    const isUser = role === "user"
    return(
        <div className="sidebar">
            <h1 className="sidebar-head">Dashboard</h1>
            <ul className="sidebar-container">
           {isUser &&  <li className="sidebar-items" onClick={()=>navigate('/dashboard')}>Projects</li>}    
                {/* <li className="sidebar-items" onClick={()=>navigate('/dashboard/users')}>Users</li> */}
              {isUser &&   <li className="sidebar-items" onClick={()=>navigate('/dashboard/reports')}>Reports</li> }    

                {isAdmin && <li className="sidebar-items" onClick={()=>navigate('/dashboard/admin/logs')}>Logs</li>}
                {isAdmin && <li className="sidebar-items" onClick={()=>navigate('/dashboard/admin/projects')}>projects</li>}
                {isAdmin && <li className="sidebar-items" onClick={()=>navigate('/dashboard/admin/users')}>users</li>}


             
            </ul>
        </div>
    )

}