import React from 'react'
import Lottie from "lottie-react";
import animation from '../IMAGE/Live chatbot.json';

export default function Contact() {
  return (
	<div>
	  <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide italic bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-800 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(80,120,255,0.35)]animate-fadeUp mb-0">
		Contact Us</h1>
		<p className='m-3 text-gray-800 text-lg'>Expanding possibilities of better tomorrow</p>
		<h2 className="text-xl md:text-3xl font-extrabold tracking-wide italic bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-800 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(80,120,255,0.35)]animate-fadeUp mb-5 text-left ms-12 mt-10">
		Let’s talk</h2>
		<p className='m-0 text-gray-700 text-lg text-left ms-12'>Ask us everything and we would love to hear from you</p>
		<div className='flex flex-wrap mt-10 '>
		<div className="ms-12 w-full md:w-[45%] h-auto bg-gradient-to-r from-[#272762] to-[#2a2a56]  rounded-2xl p-10 relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)]
border border-white/10 backdrop-blur-xl before:content-[''] before:absolute before:inset-0 before:w-full before:bg-[rgba(99,150,239,0.08)] before:blur-[40px] before:animate-shine">

  <form className="space-y-6">
    <div className="flex flex-col text-left">
      <label htmlFor="name" className="text-gray-300 font-medium mb-1">Full Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200
        focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
    </div>

    <div className="flex flex-col text-left">
      <label htmlFor="email" className="text-gray-300 font-medium mb-1">Email</label>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200
        focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
    </div>

    <div className="flex flex-col text-left">
      <label htmlFor="mobile" className="text-gray-300 font-medium mb-1">Mobile Number</label>
      <input
        type="text"
        name="mobile"
        placeholder="Enter your mobile number"
        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200
        focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
    </div>

    <div className="flex flex-col text-left">
      <label htmlFor="message" className="text-gray-300 font-medium mb-1">Message</label>
      <textarea
        name="message"
        rows="3"
        placeholder="Type your message..."
        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200
        focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
      ></textarea>
    </div>

    <button
      className="w-full mt-4 px-5 py-3 rounded-xl bg-gradient-to-r 
      from-blue-500 to-purple-500 hover:opacity-90 text-lg font-semibold
      shadow-lg shadow-blue-500/20 transition-all"
    >
      Send Message
    </button>

  </form>
</div>

	<div className='w-[50%] animate-float m-0 items-center justify-center'>
  <Lottie 
        animationData={animation}
        loop={true}
        className="w-[500px] h-[400px]"
      />
    
		<h4 className='mt-10 text-gray-900 text-xl'>Kenmerk Softwares,Dhottappankulam <br />
            Sulthan Bathery,Wayanad <br />
            Mob: 7012786273</h4>
        <p>kenmerksoftwares@gmail.com</p>
		</div>
		</div>
	</div>
  )
}
