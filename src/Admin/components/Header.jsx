import React from 'react'
import '../styles/Header.css';
import logo from "../../assets/logo.png";
import { Link } from 'react-router-dom';
 function Header() {
return (
   <div className="header-container">
         <Link className="navbar-brand" to="/">
          <img
            src={logo}
            alt="TalentGrid Logo"
            className="navbar-logo"
          />
        </Link>
      <div className="header-container-box">
         <div className="header-item">Admin</div> 
            
      </div>
   </div>
 )
}
 export default Header;