import React from "react";
import logo from'../IMAGE/kenmerk white.png';
import logo2 from '../IMAGE/kenmerk.png';
import church from "../IMAGE/chrch.webp";
import Lottie from "lottie-react";
import bg from '../IMAGE/home-kenn.jpg'
export default function Home() {
  return (
    
<div className="relative z-10">
<nav className="relative w-full flex items-center justify-between px-6 md:px-16 py-5 bg-white/60 backdrop-blur-xl border border-white/20 rounded-full max-w-7xl mx-auto mt-6 shadow-[0_0_25px_rgba(156,163,175,0.45)]">
 <div className="absolute inset-0 rounded-full
    bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10
    blur-xl -z-10"></div>
  <div className=" font-semibold tracking-wide">
          <img className="w-[150px]"src={logo2} alt="Kenmerk"/>
  </div>
<ul className="hidden md:flex items-center gap-10 text-gray-900 text-md">
  <li className="hover:text-lg hover:text-black transition-all duration-300 ease-in-out">Home</li>
  <li className="hover:text-lg hover:text-black transition-all duration-300 ease-in-out">About</li>
  <li className="hover:text-lg hover:text-black transition-all duration-300 ease-in-out">Services</li>
  <li className="hover:text-lg hover:text-black transition-all duration-300 ease-in-out">Products</li>
  <li className="hover:text-lg hover:text-black transition-all duration-300 ease-in-out">Works</li>
  <li className="hover:text-lg hover:text-black transition-all duration-300 ease-in-out">Contact</li>
</ul>
 <button className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:bg-blue-500 text-sm font-medium shadow-lg">
          Contact Us
        </button>
  </nav>
<div
className="flex items-center justify-between gap-7 px-6"
>
<div className="flex-1 ms-5 font-sans">
  <div className="relative z-10 flex flex-col text-left mt-0">
    <h1 className="text-4xl md:text-6xl font-bold leading-tight not-italic">
      <span className="font-bold bg-gradient-to-r from-blue-800 to-purple-800 text-transparent bg-clip-text">
      KENMERK <br /> Listening to you, and
      </span>
      <br /><span className="bg-gradient-to-r from-purple-600 to-blue-600 text-transparent bg-clip-text">answering with software</span> 
    </h1>

    <p className="text-xl font-medium mt-6 max-w-[600px] bg-gradient-to-r from-gray-900 to-gray-900 bg-clip-text text-transparent">
      Kenmerk Softwares is a leading IT company in Wayanad, Kerala,
      offering web development, mobile app development, software solutions,
      and digital services to help businesses grow online.
    </p>

    <p className="text-gray-800 text-md mt-6 max-w-xl">
      Powering your business with innovative software solutions.
    </p>
  </div>
</div>
      <div
  className="overflow-hidden gap-7 px-2 w-[550px] h-[550px] mt-10 flex-1 flex justify-center bg-gray-200 bg-cover bg-center bg-blend-multiply opacity-80 rounded-2xl "
  style={{
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}></div>
</div>  

</div>



  );
}

