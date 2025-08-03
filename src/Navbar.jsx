import React from 'react'
import'./Nav.css';
import img from'./Create_a_Logo_Online___Free_Logo_Maker___Generator___TURBOLOGO_and_6_more_pages_-_Profile_1_-_Microsoft__Edge_1_22_2025_9_02_06_PM-removebg-preview.png';

function Navbar() {
  return (
    <div className='nav'>
      <ul>
        <li className='main'><img src={img} alt="img" /></li>
        <li>Home</li>
        <li>About</li>
        <li>Service</li>
        <li><input type="text" name="search" id="search" placeholder='search' /> <button>Search</button></li>
      </ul>
    </div>
  )
}

export default Navbar
