import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [nameError, setNameError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");

  const navigate = useNavigate();

  const handleCreate = async () => {
    let valid = true;

    if (!name) {
      setNameError("Enter the title");
      valid = false;
    }

    if (!description) {
      setDescriptionError("Enter the description");
      valid = false;
    }

    if (!valid) return;

    const token = localStorage.getItem("token");

    const newProject = {
      name,
      description,
    };

    try {
      const res = await fetch("http://localhost:5000/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newProject),
      });

      if (!res.ok) {
        const errData = await res.json();
        alert(errData.message || "Failed to create project");
        return;
      }
      setName("");
setDescription("");
setNameError("");
setDescriptionError("");

      // ✅ SUCCESS → go back to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.error("Error:", err);
      alert("Server error");
    }
  };

  return (
    <div className="project-container">
      <h3>Create Project</h3>

      <div className="input-wrapper">
        <input
          type="text"
          value={name}
          placeholder="Enter your Project Title"
          onChange={(e) => {
            const value = e.target.value;

            if (value.length > 30) {
              setNameError("Max 30 characters allowed");
              return;
            }

            const regex = /^[a-zA-Z0-9]*$/;
            if (!regex.test(value)) {
              setNameError("Only letters and numbers allowed");
              return;
            }

            setName(value);
            setNameError("");
          }}
          className="project-container-input"
        />
        {nameError && <div className="error-message">{nameError}</div>}
      </div>

      <div className="input-wrapper">
        <input
          type="text"
          value={description}
          placeholder="Enter Your Project Description"
          onChange={(e) => {
            const value = e.target.value;

            if (value.length > 100) {
              setDescriptionError("Max 100 characters allowed");
              return;
            }

            const regex = /^[a-zA-Z0-9]*$/;
            if (!regex.test(value)) {
              setDescriptionError("Only letters and numbers allowed");
              return;
            }

            setDescription(value);
            setDescriptionError("");
          }}
          className="project-container-input"
        />
        {descriptionError && (
          <div className="error-message">{descriptionError}</div>
        )}
      </div>

      <button className="project-container-button" onClick={handleCreate}>
        Create
      </button>
    </div>
  );
}