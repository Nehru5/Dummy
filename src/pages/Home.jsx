import React from 'react'
import Navbar from '../components/Navbar'
import "./Home.css"
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
const Home = () => {
  let navigate = useNavigate()
  return (
    <>
      <Navbar/>
      <div className="hero">
        <h2>Welcome to <span style={{color:"orange"}}>Cartify</span> 🛒</h2>
        <p>Discover the best products at unbeatable prices</p>
        <button onClick={()=>{navigate("/products")}}>Shop now</button>
      </div>

      <center><h1 style={{marginTop:"30px", color:"rgb(250, 168, 25)"}}>Shop by Category</h1></center>

      <div className="showcase">
          <img src="https://media.istockphoto.com/id/1051345934/photo/pine-box-full-of-colorful-fresh-vegetables-on-a-white-background.jpg?s=612x612&w=0&k=20&c=gGGOtuIYnWCzfk6Ui7zBE5h-AmTFeudpzOtHv92KT6E=" alt="" />
          <img src="https://3.imimg.com/data3/TA/RG/MY-10721674/fruits-vegetable-500x500.jpeg" alt="" />
          <img src="https://mzfoodtest.com/wp-content/uploads/2022/06/dairy-products.jpg" alt="" />
      </div>


      <div className="showcase">
          <img src="https://media.licdn.com/dms/image/v2/D5612AQE2ysW3AE2tmQ/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1711043326300?e=2147483647&v=beta&t=UBgmIuUDmVZ1pSx1R_uZk6U9tafiKUKxEEvSTHkHRFE" alt="" />
          <img src="https://www.beatsbydre.com/content/dam/beats/web/product/earbuds/powerbeats-pro-2/plp/plp-pbpro2-hyperpurple.jpg.large.2x.jpg" alt="" />
          <img src="https://m.media-amazon.com/images/G/01/consumerelectronics/WIN22_Group_01591_White_592x304.jpg" alt="" />
      </div>

      <div className="showcase">
          <img src="https://redtape.com/cdn/shop/files/RPL0007A_1.jpg?v=1770355957&width=533" alt="" />
          <img src="https://imagescdn.thecollective.in/img/app/product/1/1039717-15027061.jpg?asp=true&crop=700&auto=format" alt="" />
          <img src="https://d3995ea24pmi7m.cloudfront.net/ft-media/catalog/product/P/5/P508BL4V_1_lar.jpg" alt="" />
      </div>

      <Footer/>
    </>
  )
}

export default Home