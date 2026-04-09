import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateUserForm( ){
    const[username,setUsername]= useState("")
    const[password,setPassword] =useState("")
    const[usernameError,SetUsernameError] = useState("")
    const[passwordError,setPasswordError] = useState("")


    const navigate = useNavigate()

    const handleSubmit = async (e)=>{

        let valid = true 
        if(!username||!password){
            valid = false
            setPasswordError("enter the valid password")
            SetUsernameError("enter the valid name")
        }
        if(!valid)return
        e.preventDefault()
        const token = localStorage.getItem("token")
        await fetch("http://localhost:5000/admin/users",{
            method :"POST",
            headers:{
                "content-type":"application/json",
                "Authorization":`Bearer ${token}`
            },
            body:JSON.stringify({username,password})
        })

        setUsername("")
        setPassword("")
       navigate("/dashboard/users")
    }


    return(
    <form onSubmit={handleSubmit} className="project-container">
           Create User
        <div className="input-wrapper">
         
    <input
         type="text"
         placeholder="username"
          autoComplete="off"
         value={username}
         onChange={(e)=>{
              const value = e.target.value
               if (value.length > 30) {
              setUsernameError("Max 30 characters allowed");
              return;
            }

            const regex = /^[a-zA-Z0-9]*$/;
            if (!regex.test(value)) {
              setUsernameError("Only letters and numbers allowed");
              return;
            }
                 setUsername(value)
                 SetUsernameError("")
         } }
         />

         {usernameError && <div className="error-message">{usernameEror}</div>}
        </div>
    
        <input
         type="password"
         placeholder="password"
          autoComplete="new-password"
         value={password}
         onChange={(e)=>{
            const value = e.target.value
               if (value.length > 12) {
              setPasswordError("Max 12 characters allowed");
              return;
            }

           
                 setPassword(value)
                 SetPasswordError("")
         }}
         />
         
         {passwordError && <div className="error-message">{passwordError}</div>}
         <button type="submit">CreateUser</button>
    </form>
    )
}