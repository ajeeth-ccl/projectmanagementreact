import { useEffect, useState } from "react"
import Pagination from "./Pagination"
import Search from "./Search"


export default function AdminUsers(){
    const[users,setUsers] = useState([])
    const[page,setPage] = useState(1)
    const[total,setTotal] = useState(0)
    const[search,setSearch]=useState("")

    const limit =5


    const fetchUsers = async()=>{
            const token  = localStorage.getItem("token")
            const res = await fetch(`http://localhost:5000/admin/users?page=${page}&limit=${limit}&search=${search}`,{
                headers:{
                    Authorization :`Bearer ${token}`
                },
            })
            const data = await res.json()
             console.log("Fetched users:", data.data);
            setUsers(data.data)
            setTotal(data.total)
        }
    useEffect(()=>{
        fetchUsers()
    },[page,search])

    const toggleUser = async(id,isActive)=>{
        const token = localStorage.getItem("token")

        await fetch(`http://localhost:5000/admin/users/${id}/toggle`,{
            method:"PUT",
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body:JSON.stringify({isActive})
        })
        fetchUsers()
        console.log("Toggle user:", id, isActive);
    }

    return(
        <div className="project-page">
            <h1>Users</h1>
            <Search value={search}
            onChange={(val)=>{setSearch(val)
                setPage(1)
            }}
            placeholder="Search users"/>
            <div className="table-container">
                 <table  border="1" cellPadding="8" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>USERNAME</th>
                        <th>ROLE</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u,index)=>(
                        <tr key={u.id}>
                            <td>{(page-1)*limit+index+1}</td>
                            <td>{u.username}</td>
                            <td>{u.role}</td>
                            <td>{u.is_active?"Active":"InActive"}</td>
                            <td>
                                <button onClick={()=>toggleUser(u.id,u.is_active)}
                                disabled={u.id === parseInt(localStorage.getItem("userId"))}
                                    >{u.is_active?"deactivate":"Activate"}</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
           
            <Pagination page={page}setPage={setPage}total={total}limit={limit}/>
        </div>
    )
}
