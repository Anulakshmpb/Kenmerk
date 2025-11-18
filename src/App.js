import React from "react";
import './App.css';
import Home from './Components/Home';
import About from "./Components/About";
import Services from "./Components/Services";
import Products from "./Components/Vision";
import Vision from "./Components/Vision";
import Projects from "./Components/Projects";
import logo from '../src/IMAGE/kenmerk white.png';
import logo2 from './IMAGE/kenmerk.png';
import Clients from "./Components/Clients";
import FeedBack from "./Components/FeedBack";
import Contact from "./Components/Contact";
export default function App() {
  return (
    <div className="App">
  <div className="min-h-screen w-full bg-gray-200 text-black relative overflow-hidden">
    
    <div className="relative min-h-screen w-full overflow-hidden bg-blue">

    <div className="relative z-10">
 <Home/>
 <About/>
 <Vision/>
<Services/>
<Projects/>
<Clients/>
<FeedBack/>
<Contact/>
 <footer className=" bg-gradient-to-b from-gray-850 via-black to-gray-900 py-12 px-6  bg-white/60 backdrop-blur-xl border border-white/20 max-w-full mx-auto mt-6 shadow-[0_0_25px_rgba(156,163,175,0.45)]">
 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-700">
<div className="space-y-4 text-center">

  <div className="relative w-[100px] mx-auto"> 
    <div className="before:content-[''] before:absolute before:top-0 before:left-0 before:h-full
      before:w-full before:bg-gradient-to-r from-blue-900 to-purple-900 before:blur-[25px] before:animate-shine relative">
      <img 
        src={logo2} 
        alt="Kenmerk" 
        className="w-[200px] relative z-[2] mx-auto"
      />
    </div>
  </div>

  <p className="font-body text-md leading-relaxed text-black">
    Delivering modern web, mobile, and software solutions with innovation, 
    precision and 2025-grade tech expertise.
  </p>

  <p className="text-sm text-gray-700 mt-4">
    © 2025 Kenmerk Softwares. All rights reserved.
  </p>

</div>


   {/* links */}
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-black">Quick Links</h3>
      <ul className="space-y-2 font-body">
        <li className="hover:text-blue-800 hover:text-lg transition-all cursor-pointer">
          Home
        </li>
        <li className="hover:text-blue-800 hover:text-lg transition-all cursor-pointer">
          Services
        </li>
        <li className="hover:text-blue-800 hover:text-lg transition-all cursor-pointer">
          About Us
        </li>
        <li className="hover:text-blue-800 hover:text-lg transition-all cursor-pointer">
          Contact
        </li>
      </ul>
    </div>

  
    <div>
      <h3 className="text-xl font-bold text-black mb-3">Stay Updated</h3>
      <div className="flex flex-col gap-4">

        
        <div className="flex items-center bg-white/5 backdrop-blur-xl rounded-xl px-4 py-2 border border-white/10 shadow-lg shadow-gray-900/20">
           <input 
            type="email" 
            placeholder="Enter your email"
            className="w-full bg-transparent border-none outline-none 
                       text-gray-800 font-body placeholder-gray-500 shadow-sm shadow-gray-100"
          />

          <button className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-accent font-semibold
                              shadow-md hover:shadow-blue-500/20 hover:scale-105 transition-all duration-300">
            Subscribe
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4">
        <button
  type="button"
  className="p-3 rounded-full bg-white/5 backdrop-blur-xl border-white/10 cursor-pointer 
  hover:bg-gradient-to-r from-blue-600 to-purple-600 
  hover:shadow-gray-900 hover:shadow-md hover:translate-y-1 
  transition-all duration-300"
  aria-label="Chat on WhatsApp"
>
  <svg 
    className="w-6 h-6 fill-current text-[#111827]"
    viewBox="0 0 24 24"
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.6A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.2-3.48-8.52zM12 22c-1.94 0-3.82-.53-5.46-1.53l-.39-.23-3.7.96.99-3.61-.25-.4A9.94 9.94 0 0 1 2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10zm5.14-7.14c-.28-.14-1.63-.81-1.88-.9-.25-.09-.43-.14-.61.14-.18.28-.71.9-.87 1.09-.16.19-.32.21-.6.07-.28-.14-1.19-.44-2.27-1.36-.84-.74-1.41-1.66-1.58-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.3.41-.45.14-.16.18-.28.27-.47.09-.19.04-.34-.03-.49-.07-.14-.63-1.49-.86-2.06-.23-.53-.46-.46-.63-.47l-.53-.01c-.18 0-.49.07-.74.35-.25.28-.97.95-.97 2.33 0 1.38 1 2.73 1.15 2.93.16.21 1.96 3.01 4.76 4.2.67.29 1.19.47 1.6.59.66.2 1.24.17 1.71.11.52-.08 1.62-.67 1.85-1.31.23-.64.23-1.2.16-1.32-.07-.11-.26-.18-.55-.33z"/>
  </svg>
</button>



        <div className="p-3 rounded-full bg-white/5  border-white/10 hover:bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-gray-900 hover:shadow-md hover:translate-y-1 transition-all duration-300 cursor-pointer">
            <svg className="w-6 h-6 fill-current text-gray-900" viewBox="0 0 24 24">
            <path d="M22.675 0h-21.35C.597 0 0 .6 0 1.326v21.348C0 23.403.597 24 1.325 24H12.82v-9.294H9.692V11.01h3.128V8.41c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.1 2.794.144v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.696H16.56V24h6.115C23.403 24 24 23.403 24 22.674V1.326C24 .6 23.403 0 22.675 0z"/>
            </svg>

        </div>
          
        <div className="p-3 rounded-full bg-white/5 backdrop-blur-xl  border-white/10 cursor-pointer hover:bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-gray-900 hover:shadow-md hover:translate-y-1 transition-all duration-300">
            <svg className="w-6 h-6 fill-current text-gray-900" viewBox="0 0 24 24">
            <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.3 2.4.5.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.5.4 1.2.5 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.9-.5 2.4-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1.2.4-2.4.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.3-2.4-.5-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.5-.4-1.2-.5-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.9.5-2.4.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1.2-.4 2.4-.5C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 .1 5.6.2 4.6.4 3.9.7c-.8.3-1.5.8-2.2 1.5-.7.7-1.2 1.4-1.5 2.2-.3.7-.5 1.7-.6 3.1C-.1 8.3 0 8.7 0 12s-.1 3.7.1 5c.1 1.4.3 2.4.6 3.1.3.8.8 1.5 1.5 2.2.7.7 1.4 1.2 2.2 1.5.7.3 1.7.5 3.1.6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.4-.1 2.4-.3 3.1-.6.8-.3 1.5-.8 2.2-1.5.7-.7 1.2-1.4 1.5-2.2.3-.7.5-1.7.6-3.1.1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.4-.3-2.4-.6-3.1-.3-.8-.8-1.5-1.5-2.2-.7-.7-1.4-1.2-2.2-1.5-.7-.3-1.7-.5-3.1-.6C15.7.1 15.3 0 12 0z"/>
            <circle cx="12" cy="12" r="3.5"/>
            <circle cx="18" cy="6" r="1.2"/>
            </svg>

        </div>

        <div className="p-3 rounded-full bg-white/5 backdrop-blur-xl  border-white/10 cursor-pointer hover:bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-gray-900 hover:shadow-md hover:translate-y-1 transition-all duration-300">
            <svg className="w-6 h-6 fill-current text-gray-900" viewBox="0 1 20 24">
            <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.9-2.2 4-2.2 4.3 0 5.1 2.8 5.1 6.4V24h-4v-7.7c0-1.8 0-4.1-2.5-4.1-2.5 0-2.9 2-2.9 4v7.8h-4V8z"/>
            </svg>

        </div>

        </div>

      </div>
    </div>

  </div>
</footer>

  </div>
</div>
</div>

</div>

  );
}


