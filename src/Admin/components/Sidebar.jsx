import React from 'react'
import { Link } from "react-router-dom";
import '../styles/Sidebar.css'; 
function Sidebar() {
  return (
    <div className="sidebar-container">
       <h1>Sidebar</h1>
       <div className="sidebar-container-box">
        <div className="sidebar-item"><Link to="/Admin">Dashboard</Link></div>
       <div className="sidebar-item"><Link to="/Admin/Job">Jobs</Link></div> 
        <div className="sidebar-item">Applicant</div>
        <div className="sidebar-item">Company</div>
        <div className="sidebar-item"><Link to="/Admin/pages-manager">Pages & Blogs</Link></div>
        <div className="sidebar-item">Settings</div>
        <div className="sidebar-item">Logout</div>

        
       </div>
       
     </div>
  )
}
export default Sidebar;