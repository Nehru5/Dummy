import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Billing from './pages/Billing'
import Success from './pages/Success'
import Orders from './pages/Orders'
const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/productdetail/:id' element={<ProductDetails/>}/>
        <Route path='/orders' element={<Orders/>}/>
        <Route path='/billing/:id' element={<Billing/>}/>
        <Route path='/success' element={<Success/>}/>
      </Routes>
    </>
  )
}

export default App