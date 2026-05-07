import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Beauty from './Pages/Beauty'
import Genz from './Pages/Genz'
import Home from './Pages/Home'
import Kids from './Pages/Kids';
import Login from './Pages/Login';
import Men from './Pages/Men'
import Register from './Pages/Register'
import Women from './Pages/Women'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BoysPRO from './Pages/BoysPRO'

const App = () => {
  return (
    <div>
      {/* <Navbar/>
    <Beauty/>
    <Genz/>
    <Home/>
    <Kids/>
    <Login/>
    <Men/>
    <Register/>
    <Women/>
      <Footer/>
      
       */}
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path={"/"} element={<Home />} />

          <Route path={"/register"} element={<Register />} />
          <Route path={"/beauty"} element={<Beauty />} />
          <Route path={"/genz"} element={<Genz />} />
          <Route path={"/Kids"} element={<Kids />} />
          <Route path={"/Login"} element={<Login />} />
          <Route path={"/Men"} element={<Men />} />
          <Route path={"/Women"} element={<Women />} />
          <Route path={"/BoysPRO"} element={<BoysPRO />} />



        </Routes>
        <Footer />

      </BrowserRouter>



    </div>
  )
}

export default App