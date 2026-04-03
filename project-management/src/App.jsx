import{Routes,Route} from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Reports from "./pages/Reports"
import Users from "./pages/Users"
import ProjectPage from "./components/ProjectPage"
import CreateProject from "./components/CreateProject"
import CreateUserForm from "./components/CreateUserForm"




 export default function App() {


  return (
   
    <Routes>
      <Route path="/" element = {<Login/>}/>
      <Route path="/register" element ={<Register/>}/>
      <Route path="/dashboard/*" element ={<Dashboard/>}>
      <Route path="" element={<ProjectPage/>}/>
      <Route path="create-project" element={<CreateProject/>}/>
      <Route path="create-user-form" element ={<CreateUserForm/>}/>
      <Route path="reports" element = {<Reports/>}/>
      <Route path="users" element = {<Users/>}/>

      </Route>
  
   

    </Routes>
  
  )
}

