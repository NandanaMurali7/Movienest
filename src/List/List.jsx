import React from 'react'
import './List.css';

function List() {
  return (
    <div className='head'>
        <h3>MOVIE SERIES</h3>
      <div className='nav-sec'>
        <ul>
            <li>SHOW ALL</li>
            <li>LATEST TRAILERS</li>
            <li>TOP RATED</li>
            <li>MOST COMMENTED</li>
            <li>SEARCH  <input type="text"  id="box" /> GO!</li>
        </ul>
      </div>
    </div>
  )
}

export default List
