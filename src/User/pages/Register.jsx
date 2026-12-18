import { useState } from "react";
import "../styles/Register.css";
import { Link, useNavigate } from "react-router-dom";
function Register() {
  const [name, setName] = useState("");
  const [email,setEmail] = useState("");
   const [password,setPassword] = useState("");
    const navigate = useNavigate();
    const handleRegister = async(e)=>{
      e.preventDefault()
      try{
        const response = await fetch("http://localhost:8080/api/auth/register",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            name,
            email,
            password
          })
      });
          const data = await response.json();
          if (!response.ok){
            alert(data.message || "Registration failed!");
            return;
          }
          alert(data.message || "Registration successful!");
          navigate('/login');
        } catch (error) {
          console.error("Registration error",error)
          alert("An error occurred during registration");
          alert("Does not conected to backend server");
        }
      };
        
      
    
  return (
   <div className="register-container">
      <form className="register-box" onSubmit={handleRegister}>
      <h1>Register Page</h1>

      <input type="text" placeholder="Enter Name" value={name} onChange={(e)=> setName(e.target.value)} required/>
      <br /><br />

      <input type="email" placeholder="Enter Email" value={email} onChange={(e)=> setEmail(e.target.value)} required/>
      <br /><br />

      <input type="password" placeholder="Enter Password" value={password} onChange={(e)=> setPassword(e.target.value)} required/>
      <br /><br />

      <button type="submit">Register</button>
      <Link to="/login" className="Back-button">Back</Link>
    </form>
    </div>
  );
}

export default Register;