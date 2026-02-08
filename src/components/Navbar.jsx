import React, { useEffect, useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`navbar ${show && 'navbar-black'}`}>
      <img
        className="navbar-logo"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
      />
      <div className="navbar-nav">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#tv-shows">TV Shows</a></li>
          <li><a href="#movies">Movies</a></li>
          <li><a href="#new">New & Popular</a></li>
          <li><a href="#my-list">My List</a></li>
        </ul>
      </div>
      <div className="navbar-right">
        <div className="search-icon">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M10.5 3C5.80558 3 2 6.80558 2 11.5C2 16.1944 5.80558 20 10.5 20C12.6803 20 14.6558 19.1892 16.1529 17.8409L20.7071 22.3951C21.0976 22.7856 21.7308 22.7856 22.1213 22.3951C22.5118 22.0046 22.5118 21.3714 22.1213 20.9809L17.5671 16.4267C18.8124 14.93 19.5 13.0391 19.5 11C19.5 6.30558 15.6944 2.5 11 2.5C6.30558 2.5 2.5 6.30558 2.5 11C2.5 15.6944 6.30558 19.5 11 19.5C11.9859 19.5 12.9279 19.3333 13.7999 19.0257L18.5858 23.8116C18.9763 24.2021 19.6095 24.2021 20 23.8116C20.3905 23.4211 20.3905 22.7879 20 22.3974L15.2141 17.6116C17.3248 15.9607 18.75 13.3884 18.75 10.5C18.75 6.36609 15.3839 3 11.25 3C7.11609 3 3.75 6.36609 3.75 10.5C3.75 14.6339 7.11609 18 11.25 18C12.8054 18 14.2498 17.5301 15.4676 16.7031L20.2071 21.9426C20.5976 22.3332 21.2308 22.3332 21.6213 21.9426C22.0118 21.5521 22.0118 20.9189 21.6213 20.5284L16.8818 15.2889C18.2504 13.9501 19 12.0802 19 10C19 5.58172 15.4183 2 11 2C6.58172 2 3 5.58172 3 10C3 14.4183 6.58172 18 11 18C12.4085 18 13.7263 17.6155 14.8641 16.9356L19.6464 21.7179C20.0369 22.1085 20.6701 22.1085 21.0607 21.7179C21.4512 21.3274 21.4512 20.6942 21.0607 20.3037L16.2783 15.5213C17.7969 14.146 18.75 12.1804 18.75 10C18.75 5.21268 14.8373 1.25 10 1.25C5.16266 1.25 1.25 5.21268 1.25 10C1.25 14.7873 5.16266 18.75 10 18.75C11.4109 18.75 12.7451 18.3955 13.9193 17.7701L18.7071 22.9521C19.0976 23.3426 19.7308 23.3426 20.1213 22.9521C20.5118 22.5615 20.5118 21.9284 20.1213 21.5378L15.3334 16.3558C16.6015 14.8112 17.25 12.7269 17.25 10.5C17.25 6.7113 14.3605 3.52 11.25 3.253C11.3333 3.1667 11.4167 3.0833 11.5 3Z"></path>
          </svg>
        </div>
        <div className="user-profile">
          <img
            className="avatar"
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
            alt="User Avatar"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;