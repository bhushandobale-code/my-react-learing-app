import { useEffect, useState } from "react";
import "../styles/About.css";
function About() {
  const[About,setAbout]=useState([]);
  useEffect(()=>{
    fetch("http://localhost:8080/api/pages/type/ABOUT")
    .then((res)=> res.json())
    .then((data)=>setAbout(data))
    .catch((err)=>console.error("Error fetching About page:",err));
  
  },[]);
  return (
    <div className="about-container">
      <h1 className="page-heading">About Us</h1>
      {About.length === 0 ?(
      <div className="about-box">
        <p>Not found...</p>
        </div>
        ) : (
          <div className="About-grid">
            {About.map((About)=>
            (
            <div className="about-box" key={About.id}>
              <h2>{About.title}</h2>
              
              {About.extraInfo&&(
                <p className="about-extra">{About.extraInfo}</p>
              )}
              <p>{About.content}</p>
              </div>
            ))}
            </div>
        )}
        
     </div>
  );
}
  


export default About;