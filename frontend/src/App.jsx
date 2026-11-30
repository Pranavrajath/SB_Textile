import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Component/Home'
import Products from './Component/Pages/Products'
import Navbar from './Component/NavBar'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </>
  )
}

export default App