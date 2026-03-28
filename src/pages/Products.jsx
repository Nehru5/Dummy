import axios from 'axios'
import "./Products.css"
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'

const Products = () => {
  const [products, setProducts] = useState([])
  let navigate = useNavigate()

  function handleProduct(id){
    navigate(`/productdetail/${id}`)
  }

  useEffect(()=>{
    axios.get("http://localhost:3000/products")
    .then(x=>setProducts(x.data))
  },[])
  return (
    <>
      <Navbar/>
      <center>
        <h1 style={{marginTop:"30px",marginBottom:"40px", backgroundColor:"orange", padding:"15px"}}>Products</h1>
      </center>
      <div className="product-container">
        {products.map((x)=>{
          return <div className="card">
            <img src={x.img} alt="" />
            <p><b>{x.name}</b></p>
            <p style={{color:'green'}}><b>Rs. {x.price}</b></p>
            <button onClick={()=>{handleProduct(x.id)}}>View</button>
          </div>
        })}
      </div>
    </>
  )
}

export default Products