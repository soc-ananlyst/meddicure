import React,{useState} from "react";
import { ToastContainer,toast } from "react-toastify";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Ai from "./pages/Ai";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AuthPage from "./pages/AuthPage";
import NewsLetter from "./components/NewsLetter";
import Footer from "./components/Footer";
import MenuBottom from "./components/MenuBottom";
import Profile from "./pages/Profile";
import VideoCall from './components/VideoCall'
import DoctorDetail from "./pages/DoctorDetail";
import Pharmacy from "./pages/Pharmacy";
import Account from "./pages/Account";
import TendHomePage from "./pages/MyHome";
import Doctor from "./pages/Doctor";

const App = ()=>{

  const current_route = window.location.pathname;



  return(
    <div className="dark:bg-gray-800">
      <ToastContainer />

      {
        current_route == '/account' ? '' : ''
      }
      


      <Routes className="">
        <Route path='/' element={<TendHomePage/>}/>
        <Route path="/booking" element={<Booking />}/>
        <Route path="/ai-chat" element={<Ai />}/>
        <Route path="/about-us" element={<About />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/auth0" element={<AuthPage />}/>
        <Route path="/create-profile" element={<Profile />}/>
        <Route path="/video-call" element={<VideoCall />}/>
        <Route path="/doctor-detail" element={<DoctorDetail />}/>
        <Route path="/pharmacy" element={<Pharmacy />}/>
        <Route path="/account" element={<Account/>}/>
        <Route path="/doctors" element={<Doctor/>}/>
      </Routes>
    <div className="mt-5">
      
    </div>
     
     
      <div className="fixed w-full bottom-0 lg:hidden">
        <MenuBottom />

      </div>

      

      
       
    </div>

  )
}

export default App