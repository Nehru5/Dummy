import React from 'react'
import a from "../videos/order.mp4"
import "./Success.css"
import { useNavigate } from 'react-router-dom'
const Success = () => {
  let navigate = useNavigate()
  return (
    <>
    
    
        <div className="success">
          <center><h2>🎉Order Placed 🎉</h2></center>
          <video height={"200px"} src={a} autoPlay muted loop></video>
          <button onClick={()=>{navigate("/products")}}>Shop more</button>
        </div>
    
    </>
  )
}

export default Success