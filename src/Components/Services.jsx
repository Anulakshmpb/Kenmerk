import React from 'react'
import './Services.css';

export default function Services() {
  return (
	<div>
		<div className="text-center mb-12 mt-12">
  <h1 className="text-xl md:text-3xl font-extrabold tracking-wide italic bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-800 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(80,120,255,0.35)]animate-fadeUp">
    We try our best, and we make sure we deliver the best
  </h1>
</div>

  <div className="w-full flex flex-col items-center gap-10 py-10">

  <div className="flex gap-8">
    <div className="feature-card rotate-[-5deg] group">
      <div className="icon-wrap animate-float">
        
        <svg viewBox="0 0 24 24" className="icon">
          <path d="M7 2h10a2 2 0 0 1 2 2v16l-7-3-7 3V4a2 2 0 0 1 2-2z"
            fill="currentColor" />
        </svg>
      </div>
      <h4 className="feature-title">App Development</h4>
      <p className="feature-text">
        {/* We create modern, scalable mobile applications for every platform. */}
        We have expertise in multifarious mobile apps development that will be helpfull in propelling the business in the online market.
      </p>
    </div>

    <div className="feature-card rotate-[3deg] group">
      <div className="icon-wrap animate-float">
        
        <svg viewBox="0 0 24 24" className="icon">
          <path d="M3 4h18v14H3z" fill="currentColor" />
          <circle cx="8" cy="9" r="2" fill="black"/>
          <circle cx="12" cy="9" r="2" fill="black"/>
          <circle cx="16" cy="9" r="2" fill="black"/>
        </svg>
      </div>
      <h4 className="feature-title">Web Development</h4>
      <p className="feature-text">
        {/* Full-stack web solutions from UI to backend infrastructure. */}
        We take care of every aspect of website design from programming, copywriting and graphic design to complete development of your website.
      </p>
    </div>

    <div className="feature-card rotate-[-2deg] group">
      <div className="icon-wrap animate-float">
        
        <svg viewBox="0 0 24 24" className="icon">
          <path d="M5 3h14v4H5zM5 10h14v11H5z" fill="currentColor"/>
        </svg>
      </div>
      <h4 className="feature-title">Custom Applications</h4>
      <p className="feature-text">
        {/* Tailor-made applications to fit the exact needs of your business. */}
        We have the best team to develop Custom Applications according to the requirement of the customers.
      </p>
    </div>
  </div>

  <div className="flex gap-8">
    <div className="feature-card rotate-[4deg] group">
      <div className="icon-wrap animate-float">
        
        <svg viewBox="0 0 24 24" className="icon">
          <path d="M3 3h18v10H3zM7 13v8l5-4 5 4v-8" fill="currentColor"/>
        </svg>
      </div>
      <h4 className="feature-title">Digital Marketing</h4>
      <p className="feature-text">
        {/* Smart marketing strategies to grow your online presence. */}
        Search Engine optimization, Email Marketing, Facebook Marketing, Youtube Marketing, Instagram Marketing
      </p>
    </div>

    <div className="feature-card rotate-[-4deg] group">
      <div className="icon-wrap animate-float">
        <svg viewBox="0 0 24 24" className="icon">
          <path d="M12 3l9 6-9 6-9-6zM3 14h18v7H3z" fill="currentColor"/>
        </svg>
      </div>
      <h4 className="feature-title"> Billing Softwares</h4>
      <p className="feature-text">
      We develop smart billing software to simplify invoices and improve business efficiency.
      </p>
    </div>
  </div>

</div>


	</div>
  )
}
