import React, { useState } from "react";
import CreateProject from "./CreateProject";
import CreateUserForm from "./CreateUserForm";
import { useNavigate } from "react-router-dom";

export default function DashboardMenu() {
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";
  const isRole = role === "user"

  // ✅ State to toggle forms
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showUserForm, setShowUserForm] = useState(false);

  return (
    <div className="dashboard-menu">
        <div className="dashboard-btn-row">
{isRole &&   <button
      className="dashboard-btn" 
      onClick={() => {
        setShowProjectForm(prev => !prev);
        setShowUserForm(false); // hide user form if open
      }}>
        Create Project
      </button>}

      {isAdmin && (
        <button
        className="dashboard-btn"
         onClick={() => {
          setShowUserForm(prev => !prev);
          setShowProjectForm(false); // hide project form if open
        }}>
          Create User
        </button>
      )}
        </div>
    

      {/* Conditionally render forms */}
      {showProjectForm && <CreateProject />}
      {showUserForm && <CreateUserForm />}
    </div>
  );
}