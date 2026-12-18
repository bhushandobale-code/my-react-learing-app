import { useEffect, useState } from "react";
import "../styles/Blogs.css";

function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/pages/type/BLOG")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <div className="blogs-container">
      <h1 className="blogs-heading">Blogs</h1>

      {blogs.length === 0 ? (
        <div className="blogs-box">
          <p>No blogs available yet.</p>
        </div>
      ) : (
        <div className="blogs-grid">
          {blogs.map((blog) => (
            <div className="blogs-box" key={blog.id}>
              {blog.imageUrl && (
                <img src={blog.imageUrl} alt={blog.title} className="blog-img" />
              )}
              <h2>{blog.title}</h2>
              {blog.extraInfo && (
                <p className="blog-author">By {blog.extraInfo}</p>
              )}
              <p>{blog.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Blogs;
