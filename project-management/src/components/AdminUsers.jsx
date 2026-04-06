import { useEffect, useState } from "react"


export default function AdminUsers(){
    const[users,setUsers] = useState([])
    useEffect(()=>{
        const fetchUsers = async()=>{
            const token  = localStorage.getItem("token")
            const res = await fetch("http://localhost:5000/admin/users",{
                headers:{
                    Authorization :`Bearer ${token}`
                },
            })
            const data = await res.json()
            setUsers(data)
        }
        fetchUsers()
    },[])

    return(
        <div className="project-page">
            <h1>users</h1>
            <table  border="1" cellPadding="8" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>USERNAME</th>
                        <th>ROLE</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u)=>(
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.username}</td>
                            <td>{u.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
