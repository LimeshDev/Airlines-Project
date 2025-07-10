import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './component/Home'
import About from './component/About'
import Footer from './component/Footer'
import Services from './Features/Services'
import ServiceDetail from './Features/ServiceDetail'
import Contact from './component/Contact'
import Blog from './component/Blog'
import BlogDetail from './Features/BlogDetails'


function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/service/:id" element={<ServiceDetail />} />

          <Route path="/contact" element={<Contact/>} />
          <Route path='/Blog' element={<Blog/>}/>
          <Route path="/blog/:id" element={<BlogDetail />} />
          


        </Routes>
      </div>
      <Footer />
    </Router>
  )
}

export default App
