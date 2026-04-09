// src/pages/ProjectPage.jsx
import React, { useState, useEffect } from "react";
import CreateProject from "./CreateProject";
import ProjectCard from "./ProjectCard";
import { useLocation } from "react-router-dom";
import Pagination from "./Pagination";
import Search from "./Search";

export default function ProjectPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const[page,setPage] = useState(1)
  const[total,setTotal] = useState(0)
  const[search,setSearch]=useState("")
  const limit = 5

  // Get JWT token from localStorage
  const token = localStorage.getItem("token");
  const location = useLocation()

   const fetchProjects = async () => {
      if (!token) return; // Prevent fetching if no token

      try {
        const res = await fetch(`http://localhost:5000/projects?page=${page}&limit=${limit}&search=${search}`, {
          headers: {
            "Authorization": `Bearer ${token}`, // Send JWT
          },
        });

        if (!res.ok) {
          const errData = await res.json();
          alert(errData.message || "Failed to fetch projects");
          setLoading(false);
          return;
        }
      

        const data = await res.json();
        setProjects(data.data || []);
        setTotal(data.total || 0)
        
      } catch (err) {
        console.error("Fetch Projects Error:", err);
        alert("Server error. Try again later.");
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchProjects();
  }, [token,location,page,search]);

  // const addProject = async (project) => {
  //   try {
  //     const res = await fetch("http://localhost:5000/projects", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         "Authorization": `Bearer ${token}`,
  //       },
  //       body: JSON.stringify(project),
  //     });

  //     if (!res.ok) {
  //       const errData = await res.json();
  //       alert(errData.message || "Failed to create project");
  //       return;
  //     }

  //     const newProject = await res.json();
  //     setProjects([...projects, newProject]);
  //   } catch (err) {
  //     console.error("Add Project Error:", err);
  //     alert("Server error. Try again later.");
  //   }
  // };

  const deleteProject = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/projects/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errData = await res.json();
        alert(errData.message || "Failed to delete project");
        return;
      }

      setProjects(projects.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Delete Project Error:", err);
      alert("Server error. Try again later.");
    }
  };

  if (loading) return <p>Loading projects...</p>;

  return (
    <div className="project-page">
      {/* <CreateProject addProject={addProject} /> */}
      <h3>PROJECTS</h3>
      <Search value={search}
               onChange={(val)=>{setSearch(val)
                setPage(1)
               }}
               placeholder="search projects"/>

  <table border="1" cellPadding="10">
    <thead>
      <tr>
        <th>Project Title</th>
        <th>Project Description</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {
        projects.length === 0 ? (
          <tr>
            <td colSpan={3}> No Projects Yet</td>
          </tr>

        ):(
          projects.map((p)=>(
            <ProjectCard 
            key={p.id}
            project={p}
            onDelete={()=>deleteProject(p.id)}/>
          ))
        )
      }
    </tbody>
  </table>
  <Pagination page={page} setPage={setPage} limit={limit} total={total}/>
    </div>
  );
}