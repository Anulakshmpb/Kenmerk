import React from 'react';
import profile from '../IMAGE/profile.png';

export default function FeedBack() {
  return (
	<div className='ms-[20px] m-12'>
		<h1 className="text-xl md:text-3xl font-extrabold tracking-wide italic bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-900 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(80,120,255,0.35)]animate-fadeUp mt-12">
			What our customers are saying about us</h1>

		<div className='flex flex-wrap mt-10 justify-center items-center gap-10'>
		<div className="w-[550px] h-[21rem] bg-gradient-to-r from-[#272762] to-[#2a2a56] rounded-2xl p-10 relative overflow-hidden shadow-[0_0_25px_rgba(33,33,34,0.7)]
        border border-white/10 backdrop-blur-xl before:content-[''] before:absolute before:top-0 before:left-0 before:h-full
        before:w-full before:bg-[rgba(99,150,239,0.1)] before:blur-[30px] before:animate-shine animate-float m-5"
    >
		<p className='mb-10 text-white'>“One of the best app developers. I have got made 2 fantastic products from the Kenmerk. 
			It is a vibrant and energetic team of a couple of youngesters who has great vision. 
			I suggest this team to all who seek a good app builders... Anybody can refer our apps made by this team, PSC Rank Book & Bristu”.
        </p>
		<div className='flex flex-wrap items-center ms-10'>
		<div className="w-24 h-24">
		<img
      src={profile}
      alt="Male Profile"
      className="w-24 h-24 rounded-full object-cover "
    />
    </div>
	<div className='ms-5 text-white'><h3>Jafar's English</h3></div>
	
		</div>
		
	</div>

	<div className="w-[550px] h-[21rem] bg-gradient-to-r from-[#272762] to-[#2a2a56] rounded-2xl p-10 relative overflow-hidden shadow-[0_0_25px_rgba(33,33,34,0.7)]
        border border-white/10 backdrop-blur-xl before:content-[''] before:absolute before:top-0 before:left-0 before:h-full
        before:w-full before:bg-[rgba(99,150,239,0.1)] before:blur-[30px] before:animate-shine animate-float m-5"
    >
		<p className='mb-5 text-white'>“From last 2 years i was observing the work done by this team, they are improving their quality of work on each 
			project with a significant growth, they are getting well established in the city and adding upon the reputed clients.Looking forward 
			for your excellence.Best wishes for your upcoming projects.👍🏻”.
        </p>
		<div className='flex flex-wrap items-center ms-10'>
		<div className="w-24 h-24">
		<img
      src={profile}
      alt="Male Profile"
      className="w-24 h-24 rounded-full object-cover "
    />
    </div>
	<div className='ms-5 text-white'><h3>Rohan Manoj</h3></div>
	
		</div>
		
	</div>
	</div>
	</div>
  )
}
