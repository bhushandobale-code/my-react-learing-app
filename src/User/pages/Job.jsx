import "../styles/Home.css";
import JobCard from "../components/JobCard";
import { useState,useEffect} from "react";
function Job() {
  const [searchTerm, setSearchTerm] = useState("");

  // Jobs data
 const [jobs, setJobs]=useState([]);
 useEffect(()=>{
  fetch("http://localhost:8080/api/jobs")
  .then((res)=>res.json())
  .then((data)=> setJobs(data))
  .catch((err)=>console.error("Error fetching jobs:",err));

 },[])

  // Filter logic
  const filteredJobs = jobs.filter((job) => {
    return (
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="home-container">
      <div className="home">
        <h1>All Jobs</h1>

        <input
          className="form-control mb-3"
          type="search"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <p className="results-count" style={{ color: "white" }}>
          {filteredJobs.length} jobs found
        </p>

        <div className="home-box">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Job;
