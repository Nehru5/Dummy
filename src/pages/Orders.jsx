import axios from 'axios'
import React from 'react'
import { useState,useEffect } from 'react'
import Navbar from '../components/Navbar'
import "./Orders.css"
const Orders = () => {
  const [products, setProducts] = useState([])
  useEffect(()=>{
    axios.get("http://localhost:3000/orders")
    .then(x=>setProducts(x.data))
  },[])
  return (
    <>
    <Navbar/>
      <center><h1>Your Orders</h1></center>

      {products.map((x)=>{
        return <div className="ordered-card">
          <div className="left">
          <p><b><span style={{color:"orange"}}>Product</span>: {x.productName}</b></p>
          <p><b><span style={{color:"orange"}}>Quantity</span>: {x.productQuantity}</b></p>
          <p><b><span style={{color:"orange"}}>Total</span>: Rs. {x.totalPrice}</b></p>
          <p><b><span style={{color:"orange"}}>Order Date</span>: {x.date}</b></p>
          
          
          </div>
          
          <div className="middle">
            <h3>{x.status==="delivered" ? "✅ Delivered" : "⏳ Pending"}</h3>
          </div>

          <div className="right">
            <img height={"150px"} src={x.productImage} alt="" />
            <p><b>Rating: ⭐{x.productRating}</b></p>
          </div>
        </div>
      })}
    </>
  )
}

export default Orders