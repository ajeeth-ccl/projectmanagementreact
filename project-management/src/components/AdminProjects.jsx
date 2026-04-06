import {useState,useEffect} from "react"
import React from "react"

export default function AdminProjects(){
    const[projects,setProjects] = useState([])
    useEffect(()=>{
        const fetchProjects = async()=>{
    const token = localStorage.getItem("token")
    const res =  await fetch("http://localhost:5000/admin/projects",{
        headers:{
            Authorization:`Bearer ${token}`,
        },

    })
    const data = await res.json()
    setProjects(data)
        }

        fetchProjects()
    

    },[])

    return(
        <div className="project-page">
            <h1>All Projects</h1>
            <table  border="1" cellPadding="8" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>DESCRIPTION</th>
                        <th>USERNAME</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((p,index)=>(
                        <tr key={p.id}>
                            <td>{index+1}</td>
                            <td>{p.name}</td>
                            <td>{p.description}</td>
                            <td>{p.username}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}