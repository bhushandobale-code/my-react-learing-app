import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import "../styles/PagesManager.css";

const initialForm = {
  pageType: "ABOUT",
  title: "",
  content: "",
  extraInfo: "",
  imageUrl: "",
};
const pageConfig = {
  ABOUT: {
    heading: "About Page",
    titlePlaceholder: "Heading (e.g. About TalentGrid)",
    contentPlaceholder: "Write About Us description...",
    showExtra: false,
    showImage: false,
  },
  CONTACT: {
    heading: "Contact Page",
    titlePlaceholder: "Contact Heading (e.g. Get in Touch)",
    extraPlaceholder: "Phone & Email (e.g. +91 9876543210 | info@talentgrid.com)",
    contentPlaceholder: "Office Address & Working Hours...",
    showExtra: true,
    showImage: false,
  },
  TERMS: {
    heading: "Terms & Conditions",
    titlePlaceholder: "Section Title (e.g. User Terms)",
    contentPlaceholder: "Write Terms & Conditions here...",
    showExtra: false,
    showImage: false,
  },
  BLOG: {
    heading: "Blog Post",
    titlePlaceholder: "Blog Title",
    extraPlaceholder: "Author Name (e.g. Rahul Sharma)",
    imagePlaceholder: "Blog Image URL (https://...)",
    contentPlaceholder: "Write full blog article...",
    showExtra: true,
    showImage: true,
  },
};

function PagesManager() {
  
  const [pages, setPages] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const current = pageConfig[formData.pageType] || pageConfig.ABOUT;
  const fetchPages = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/pages");
      const data = await res.json();
      setPages(data);
    } catch (err) {
      console.error("Pages fetch error:", err);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append("file", file);
    setUploading(true);

    try {
      const res = await fetch("http://localhost:8080/api/pages/upload", {
        method: "POST",
        body: uploadData,
      });
      const data = await res.json();
      setFormData((prev) => ({ ...prev, imageUrl: data.imageUrl }));
    } catch (err) {
      console.error("Image upload error:", err);
      alert("Image upload failed!");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost:8080/api/pages/${editingId}`
      : "http://localhost:8080/api/pages";
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingId ? "Page updated!" : "Page added!");
        setFormData(initialForm);
        setEditingId(null);
        fetchPages();
      }
    } catch (err) {
      console.error("Save page error:", err);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      pageType: item.pageType || "ABOUT",
      title: item.title || "",
      content: item.content || "",
      extraInfo: item.extraInfo || "",
      imageUrl: item.imageUrl || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this entry?")) return;
    await fetch(`http://localhost:8080/api/pages/${id}`, { method: "DELETE" });
    fetchPages();
  };

  return (
    <div className="dashboard-container">
      <h2>Manage Pages & Blogs</h2>

      {/* Add / Edit Form */}
            {/* Dynamic Add / Edit Form */}
      <div className="card-box">
        <h3>{editingId ? `Edit ${current.heading}` : `Add ${current.heading}`}</h3>
        <form className="job-form" onSubmit={handleSubmit}>
          <select name="pageType" value={formData.pageType} onChange={handleChange}>
            <option value="ABOUT">About Page</option>
            <option value="CONTACT">Contact Page</option>
            <option value="TERMS">Terms & Conditions</option>
            <option value="BLOG">Blog</option>
          </select>

          <input
            name="title"
            placeholder={current.titlePlaceholder}
            value={formData.title}
            onChange={handleChange}
            required
          />

          {current.showExtra && (
            <input
              name="extraInfo"
              placeholder={current.extraPlaceholder}
              value={formData.extraInfo}
              onChange={handleChange}
            />
          )}

          {current.showImage && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {uploading && <span>Uploading...</span>}
              {formData.imageUrl && (
                <img
                  src={formData.imageUrl}
                  alt="Preview"
                  style={{ width: "45px", height: "35px", objectFit: "cover", borderRadius: "4px" }}
                />
              )}
            </div>
          )}

          <textarea
            name="content"
            rows="3"
            placeholder={current.contentPlaceholder}
            value={formData.content}
            onChange={handleChange}
            style={{ gridColumn: "1 / -1", padding: "10px", borderRadius: "6px", border: "1px solid #ced4da" }}
            required
          />

          <div style={{ gridColumn: "1 / -1", display: "flex", gap: "10px" }}>
            <button type="submit" style={{ padding: "10px 24px" }}>
              {editingId ? `Update ${current.heading}` : `Save ${current.heading}`}
            </button>
            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                style={{ padding: "10px 20px" }}
                onClick={() => {
                  setEditingId(null);
                  setFormData(initialForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Pages Table */}
      <div className="card-box">
        <h3>All Pages & Blogs (From MySQL)</h3>
        <table className="jobs-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Title</th>
              <th>Extra Info</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pages.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: "center" }}>No records found</td></tr>
            ) : (
              pages.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td><b>{item.pageType}</b></td>
                  <td>{item.title}</td>
                  <td>{item.extraInfo}</td>
                  <td>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt="" style={{ width: "45px", height: "35px", objectFit: "cover", borderRadius: "4px" }} />
                    ) : "-"}
                  </td>
                  <td className="action-btns">
                    <button className="edit-btn" title="Edit" onClick={() => handleEdit(item)}><FaEdit /></button>
                    <button className="delete-btn" title="Delete" onClick={() => handleDelete(item.id)}><FaTrash /></button>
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

export default PagesManager;