// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [usernameError,setUsernameError] =useState("")
  const [passwordError,setPasswordError] = useState("")
 



const handleLogin = async () => {
let valid = true
if(!username){
  setUsernameError("Username is required")
  valid = false
}
if(!password){
  setPasswordError("password is required")
}
if (!valid) return; 


  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    console.log("LOGIN RESPONSE:", data);

    if (res.ok) {
      // Save data
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("username", data.user.username);
      localStorage.setItem("role", data.user.role);

  const role = localStorage.getItem("role")
 if (role === "admin") {
  navigate("/dashboard/admin/projects");   // ✅ FIX
} else {
  navigate("/dashboard");                 // normal user
}

    } else {
    setUsernameError(data.message||"Invalid credentials")
    setPasswordError("Invalid credentials")
    }

  } catch (err) {
    console.error("Login Error:", err);
    alert("Server error. Try again later.");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="loginpage">
      <div className="loginbox">
 <h1>Login Page</h1>
<div className="input-wrapper">
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => {
          setUsername(e.target.value)
          setUsernameError("")
        }}
        autoComplete="off"
      className={`loginbox-input ${usernameError ? "input-error" :""}`}
      />
      {usernameError && <div className="error-message">{usernameError} </div>}
</div>

<div className="input-wrapper">
<input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
         setPasswordError("")
        }}
        autoComplete="new-password"
         className={ `loginbox-input ${passwordError ? "input-error":""}`}
      />
      {passwordError && <div className="error-message"> {passwordError} </div>}
</div>
      
 

      <button onClick={handleLogin} disabled={loading} className="loginbox-button">
        {loading ? "Logging in..." : "LOGIN"}
      </button>

      <p onClick={() => navigate("/register")} style={{ cursor: "pointer" }}>
        Don't have an account? Register
      </p>
      </div>
     
    </div>
  );
}