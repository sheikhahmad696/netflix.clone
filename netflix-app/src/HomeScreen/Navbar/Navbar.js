import React, { useEffect, useState } from 'react';
import "./Navbar.css";
import { useNavigate } from 'react-router-dom';
import Image from '../../assets/Netflix-logo.png';



function Nav() {
  const [show, handleShow] = useState(false);
const navigate = useNavigate();

  const transitionNavBar = () => {
    if (window.scrollY > 100) {
      handleShow(true);
    } else {
      handleShow(false);
    }
  }
  useEffect(() => {
    window.addEventListener("scroll", transitionNavBar);
    return () => window.removeEventListener("scroll", transitionNavBar);
  }, []);
  return (
    <div className={`nav ${show && "nav__black"}`}>
      <div className="nav__contents">

        <img
         onClick={() => navigate('/home')}
          className="navlogo"
          src={Image}
          alt=""
        />

        <img
          onClick={() => navigate('/Profile')}
          className='navavatar'
          src="https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-88wkdmjrorckekha.jpg"
          alt="User Avatar"
        />
      </div>
    </div>
  );
}

export default Nav;