import {useState,useEffect} from "react"
import React from "react"
import Pagination from "../components/Pagination"
import Search from "./Search"

export default function AdminProjects(){
    const[projects,setProjects] = useState([])
    const[page,setPage] = useState(1)
    const[total,setTotal] = useState(0)
    const[search,setSearch]=useState("")
    const limit = 5

       const fetchProjects = async()=>{
    const token = localStorage.getItem("token")
    const res =  await fetch(`http://localhost:5000/admin/projects?page=${page}&limit=${limit}&search=${search}`,{
        headers:{
            Authorization:`Bearer ${token}`,
        },

    })
    const data = await res.json()
    setProjects(data.data)
    setTotal(data.total)
        }

    useEffect(()=>{
      fetchProjects()
     },[page,search])

    return(
        <div className="project-page">
            <h1>All Projects</h1>
            <Search 
              value={search}
              onChange={(val)=>{setSearch(val)
                   setPage(1)
              }}
              placeholder="search projects"/>
           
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
                            <td>{(page-1)*limit+index+1}</td>
                            <td>{p.name}</td>
                            <td>{p.description}</td>
                            <td>{p.username}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Pagination page={page} setPage={setPage} limit={limit} total={total}/>
        </div>
    )
}