import React from "react";
import Navbar from "../components/Navbar"

import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import DashboardMenu from "../components/DashboardMenu";

export default function Dashboard(){
 
    return(

        <div className="layout">
            
<Sidebar/>
          <div className="main-content">
         

           <Navbar/>
              <DashboardMenu/>
           <Outlet/>
      
          </div>
            
        </div>
    )
}