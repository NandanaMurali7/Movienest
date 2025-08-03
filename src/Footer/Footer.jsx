import React from 'react'
import './Footer.css';

function Footer() {
  return (
    <div className='footer'>
      <h2>Stay Updated on the Latest Movies!</h2>
      <div className='input-flex'>
        <input type="text" />
        <button>SUBSCRIBE</button>
      </div>
      <div className='list-2'>
        <ul>
            <li>Privacy Policy</li>
            <li>Terms and Conditions</li>
            <li>nandanamurali716@gmail.com</li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
