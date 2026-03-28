import React from 'react'
import "./Footer.css"
const Footer = () => {
  return (
    <>
      <div className="footer">
        <h2>Cartify 🛒</h2>

        <div className="category">
          <h2>Categories</h2>
          <ul>
          <li>Electronics</li>
          <li>Kitchen</li>
          <li>Dairy Products</li>
          <li>Kids wear</li>
          <li>Mens wear</li>
          <li>Ladies wear</li>
          <li>Fruits</li>
          <li>Vegetables</li>
        </ul>
        </div>

        <div className="address">
          <h2>Contact us</h2>
          <ul>
            <li>Bengaluru, India</li>
            <li>nehruraja9485@gmail.com</li>
            <li>+91 9482947529</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Footer