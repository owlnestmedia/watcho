import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import Cart from "./components/Cart"
const App = () => {
  return (
    <>
 <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/Product" element={<Product />} />
      <Route path="/Checkout" element={<Checkout />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
    
    </>
  )
}

export default App