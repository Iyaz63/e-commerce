import React from 'react'
import './App.css'
import Navbar from './Component/Navbar/Navbar.jsx'
import { BrowserRouter, Router, Routes, Route, Link } from 'react-router-dom'
import Product from './Pages/Product.jsx'
import LoginSign from './Pages/LoginSign.jsx'
import Cart from './Pages/cart.jsx'
import Shop from './Pages/Shop.jsx'
import ShopCategory from './Pages/ShopCategory.jsx'
import Footer from './Component/Footer/Footer.jsx'
import men_banner from './Component/Assets/banner_mens.png'
import women_banner from './Component/Assets/banner_women.png'
import kids_banner from './Component/Assets/banner_kids.png'
import LoginSignup from './Pages/LoginSign.jsx'


function App() {

  return (
    <>
      <div>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/' element={<Shop />} ></Route>
            <Route path='/mens' element={<ShopCategory banner={men_banner} category="men" />} ></Route>
            <Route path='/womens' element={<ShopCategory banner={women_banner} category="women" />} ></Route>
            <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kid" />} ></Route>
            <Route path='/product' element={<Product />} >
              <Route path=':productId' element={<Product />} ></Route>
            </Route>
            <Route path='/cart' element={<Cart />} ></Route>
            <Route path='/login' element={<LoginSignup />} ></Route>
          </Routes>
          <Footer/>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
