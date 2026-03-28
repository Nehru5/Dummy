import React from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import "./ProductDetails.css"
import Products from './Products'
const ProductDetails = () => {
  let {id} = useParams()
  let navigate = useNavigate()
  const [product, setProduct] = useState(null)
  useEffect(()=>{
    axios.get(`http://localhost:3000/products/${id}`)
    .then((x)=>{setProduct(x.data)})
  },[id])
  return (
    <>
      <Navbar/>
        <center>
        <h1 style={{marginTop:"30px",marginBottom:"40px", backgroundColor:"orange", padding:"15px"}}>Product Detail</h1>
      </center>
      {!product ? (<p>Loading....</p>) : (
        <div className="product-data">
        <div className="img"><img src={product.img} alt="" /></div>
        <div className="description">
          <p><b>{product.name}</b></p>
          <p><b>Rs. {product.price}</b></p>
          <p><b><i>{product.description}</i></b></p>
          <p>⭐ {product.rating}</p>
          <button onClick={()=>{navigate(`/billing/${product.id}`)}}>Place order</button>
        </div>

      </div>
      
      ) }
    </>
  )
}

export default ProductDetails