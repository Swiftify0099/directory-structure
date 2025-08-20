import React from 'react'
import { createRoot } from 'react-dom/client'
import '../src/styles/index.css'
import App from './App.jsx'
import Login from './pages/userPages/Login.jsx'
import Signup from './pages/userPages/Signup.jsx'
import { ToastContainer } from 'react-toastify'
import Navbar from './pages/Navbar.jsx'
import { Provider } from "react-redux";
import { store } from './app/store.jsx'
import Uploader from './pages/Imgfolder/uploader.jsx'
import Contact from './pages/userPages/Contact.jsx'
import Footer from './pages/userPages/Footer.jsx'
import Header from './pages/userPages/Header.jsx'
createRoot(document.getElementById('root')).render(
  <Provider store={ store } >
    <ToastContainer />
    {/* <Navbar /> */}
   {/* <Header />  */}
    {/* <App />
     {/* <Contact />  */}
    {/* <Uploader /> */}
     <Signup /> 
    {/* <Login />  */}
    <Footer />
  </Provider>

)
