import React from "react";
import { useNavigate} from "react-router-dom"
import Dashboard from "../pages/Dashboard";

export default function Navbar(){
    const navigate = useNavigate()
    const role = localStorage.getItem("role")
    const isAdmin = role === "admin"
    const handleLogout = () =>{
        localStorage.clear()
        navigate('/')
    }

    return(
        <div className="navbar">
            <h1>Project Management</h1>
           
            <button onClick={handleLogout} className="loginbox-button">Logout</button>
        </div>
    )
}