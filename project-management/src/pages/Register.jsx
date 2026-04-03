// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
    const [usernameError,setUsernameError] =useState("")
    const [passwordError,setPasswordError] = useState("")
     const [passwordStrength,setPasswordStrength]  =useState("")
  const navigate = useNavigate();

    const checkPasswordStrength = (pass) =>{
  if(!pass) return "";
    const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const mediumRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

  if(strongRegex.test(pass)) return "strong passsword"
  if(mediumRegex.test(pass)) return "medium strong password"
  return "weak password"

}

  const handleRegister = async () => {
   let valid = true
if(!username){
  setUsernameError("Username is required")
  valid = false
}
if(!password){
  setPasswordError("password is required")
  valid = false
}
if (!valid) return; 

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
       
        navigate("/"); // redirect to login page
      } 
       else {
  if (data.message.toLowerCase().includes("user name")) {
    setUsernameError(data.message);
  }
  // } else if (data.message.toLowerCase().includes("password")) {
  //   setPasswordError(data.message);
  // }
   else {
    setPasswordError(data.message || "Registration failed");
  }

      }
    } catch (err) {
      console.error("Registration Error:", err);
      alert("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registerpage">
      <div className="loginbox">
 <h1>Register Page</h1>
<div className="input-wrapper">
<input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => {setUsername(e.target.value)
          setUsernameError("")
        }}
        autoComplete="off"
         className={`loginbox-input ${usernameError ? "input-error" :""}`}
      />
       {usernameError && <div className="error-message">{usernameError} </div>}
</div>
      
<div>
  <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>{ 
          const value = e.target.value
          setPassword(value)
          setPasswordStrength(checkPasswordStrength(value))
          setPasswordError("")
        }}
        autoComplete="new-password"
       
        className={ `loginbox-input ${passwordError ? "input-error":""}`}
      />
        {passwordError && <div className="error-message"> {passwordError} </div>}

             {password && (
  <div className={`password-strength ${passwordStrength.toLowerCase()}`}>
    {passwordStrength}
  </div>
)}
</div>
      

      <button onClick={handleRegister} disabled={loading} className="loginbox-button">
        {loading ? "Registering..." : "Register"}
      </button>

      <p onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        Already have an account? Login
      </p>
      </div>
     
    </div>
  );
}