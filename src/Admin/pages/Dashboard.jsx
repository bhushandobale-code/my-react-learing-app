import { useEffect, useState } from "react";
import "../styles/Dashboard.css";


function Dashboard() {
  
   
   const [jobs, setJobs] = useState([]);
   
   // Static Applicant Count
   const totalApplicants = 25;

  useEffect(() => {
    fetch("http://localhost:8080/api/jobs")
      .then((response) => response.json())
      .then((data) => {
        setJobs(data);
      })
      .catch((error) => {
        console.error("Error fetching jobs:", error);
      });
  }, []);
return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>

      <div className="stats-row">
        <div className="stat-card">
          <h4>Total Jobs</h4>
          <p>{jobs.length}</p>
        </div>
     
      {/* Total Applicants Card */}
        <div className="stat-card">
          <h4>Total Applicants</h4>
          <p>{totalApplicants}</p>
        </div>

     </div>
     </div>
  );
}

export default Dashboard;