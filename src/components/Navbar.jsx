import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <>
      <div className="nav">
        <h2>Cartify</h2>
        <ol>
          <Link className='link' to={"/"}><li>HOME</li></Link>
          <Link className='link' to={"/products"}><li>PRODUCTS</li></Link>
          <Link className='link' to={"/orders"}><li>ORDERS</li></Link>
        </ol>
      </div>
    </>
  )
}

export default Navbar