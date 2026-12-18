import { useEffect, useState } from "react";
import "../styles/Job.css";
import { FaEdit, FaTrash } from "react-icons/fa";
const initialForm = {
  title: "",
  company: "",
  location: "",
  salary: "",
  type: "Full-Time",
  description: "",
};

function Job() {
  const [jobs, setJobs] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null); // Edit mode track karne ke liye

  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/jobs");
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error("Jobs fetch error:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add aur Update dono isi ek function se honge
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost:8080/api/jobs/${editingId}`
      : "http://localhost:8080/api/jobs";
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingId ? "Job updated successfully!" : "Job added successfully!");
        setFormData(initialForm);
        setEditingId(null);
        fetchJobs();
      }
    } catch (err) {
      console.error("Save job error:", err);
    }
  };

  // Edit button dabane par form me data bharo
  const handleEdit = (job) => {
    setEditingId(job.id);
    setFormData({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      salary: job.salary || "",
      type: job.type || "Full-Time",
      description: job.description || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    await fetch(`http://localhost:8080/api/jobs/${id}`, { method: "DELETE" });
    fetchJobs();
  };

  return (
    <div className="dashboard-container">
      {/* <h2>Admin Dashboard</h2>

      <div className="stats-row">
        <div className="stat-card">
          <h4>Total Jobs</h4>
          <p>{jobs.length}</p>
        </div>
      </div> */}

      {/* Add / Edit Job Form */}
      <div className="card-box">
        <h3>{editingId ? "Edit Job" : "Add New Job"}</h3>
        <form className="job-form" onSubmit={handleSubmit}>
          <input name="title" placeholder="Job Title (e.g. React Developer)" value={formData.title} onChange={handleChange} required />
          <input name="company" placeholder="Company (e.g. TCS)" value={formData.company} onChange={handleChange} required />
          <input name="location" placeholder="Location (e.g. Pune)" value={formData.location} onChange={handleChange} required />
          <input name="salary" placeholder="Salary (e.g. ₹3-5 LPA)" value={formData.salary} onChange={handleChange} />
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Remote">Remote</option>
            <option value="Internship">Internship</option>
          </select>
          <input name="description" placeholder="Short Description" value={formData.description} onChange={handleChange} />
          <button type="submit">{editingId ? "Update Job" : "Add Job"}</button>
          {editingId && (
            <button type="button" className="cancel-btn" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Jobs Table */}
      <div className="card-box">
        <h3>All Jobs (From MySQL)</h3>
        <table className="jobs-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: "center" }}>No jobs found</td></tr>
            ) : (
              jobs.map((job) => (
                <tr key={job.id}>
                  <td>{job.id}</td>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.salary}</td>
                  <td>{job.type}</td>
                  <td className="action-btns">
                    <button className="edit-btn" title="Edit" onClick={() => handleEdit(job)}><FaEdit /></button>
                    <button className="delete-btn" title="Delete" onClick={() => handleDelete(job.id)}><FaTrash /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Job;