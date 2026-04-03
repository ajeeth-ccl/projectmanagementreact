import React from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar(){
    const navigate  = useNavigate()
    return(
        <div className="sidebar">
            <h1 className="sidebar-head">Dashboard</h1>
            <ul className="sidebar-container">
                <li className="sidebar-items" onClick={()=>navigate('/dashboard')}>Projects</li>
                <li className="sidebar-items" onClick={()=>navigate('/dashboard/users')}>Users</li>
                <li className="sidebar-items" onClick={()=>navigate('/dashboard/reports')}>Reports</li>
             
            </ul>
        </div>
    )

}