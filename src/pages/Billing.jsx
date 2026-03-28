import axios from 'axios'
import { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import "./Billing.css"
import Navbar from '../components/Navbar'
const Billing = () => {
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)

  function increment(){
    setQuantity(quantity+1)
  }

  function decrement(){
    if(quantity>1){
      setQuantity(quantity-1)
    }
  }

  let navigate = useNavigate()

  const [name,setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  let {id} = useParams()
  useEffect(()=>{
    axios.get(`http://localhost:3000/products/${id}`)
    .then((x)=>setProduct(x.data))
  },[])

 

  function orderProduct(e){
    e.preventDefault()
    const orderData = {
    productId:product.id,
    productName: product.name,
    productImage:product.img,
    productRating:product.rating,
    productQuantity:quantity,
    totalPrice:product.price*quantity,
    customer:{
      name:name,
      email:email,
      phone:phone,
      address:address
    },
    date:new Date().toLocaleString(),
    status:"placed"
  }
    axios.post("http://localhost:3000/orders",orderData)
    .then(()=>{
          navigate("/success")
    })
  }
  return (
    <>
    <Navbar/>
      {!product ? (<p>Loading....</p>) : (
        <div className="billing-container">
        <div className="summary">
          <h3 style={{color:"red"}}>Summary</h3>
          <p><b>{product.name}</b></p>
          <p style={{color:"green"}}><b>Rs. {product.price}</b></p>
          <img height={"180px"}  src={product.img} alt="" />
          <div className="quantity">
            <button onClick={decrement}>-</button>
            <h3>{quantity}</h3>
            <button onClick={increment}>+</button>
          </div>
          
          <h3 style={{color:"red",textAlign:"center"}} >Total: {quantity*product.price}</h3>
        </div>

        <div className="form-data">
          <form onSubmit={orderProduct}>
            <h2 style={{textAlign:"center"}}>Add Details</h2>
          <input type="text" placeholder='Enter name' required value={name} onChange={(e)=>{setName(e.target.value)}} /><br />
          <input type="text" placeholder='Enter email' required value={email} onChange={(e)=>{setEmail(e.target.value)}} /><br />
          <input type="text"placeholder='Enter phone number' required value={phone} onChange={(e)=>setPhone(e.target.value)} /><br />
          <textarea placeholder='Enter address' required value={address} onChange={(e)=>{setAddress(e.target.value)}}></textarea> <br />
          <button>Confirm Order</button>
        </form>
        </div>
      </div>
      )}
    </>
  )
}

export default Billing