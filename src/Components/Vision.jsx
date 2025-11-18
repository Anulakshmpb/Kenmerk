import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
export default function Vision() {
   const controls = useAnimation();
    const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  
    React.useEffect(() => {
      if (inView) controls.start("visible");
    }, [inView, controls]);
  
    const infiniteStroke = {
      hidden: { pathLength: 0, opacity: 1 },
      visible: {
        pathLength: 1,
        opacity: [1, 0.8, 0.5],
        transition: {
          duration: 2,          
          ease: "linear",
          repeat: Infinity,
          // repeatType: "loop",
        },
      },
    };
  return (
    
    <div
    className="relative flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto px-6 md:px-10 mb-10
               bg-gradient-to-r from-[#272762] to-[#2a2a56]
               rounded-[30px] shadow-xl shadow-blue-400/40 overflow-hidden blur-border"
  >
  {/* Left Side: Text */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full md:w-1/2 text-center md:text-left z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-blue-200 text-transparent bg-clip-text
                      mb-6 leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
          Our Vision
        </h2>
        <p className="text-white text-base md:text-lg leading-relaxed">
          Our Vision is to be a leading Web Solution company in IT sector and progress in our current position in market.
          We know that Customer’s growth is our growth, so we commit our customers to help in achieving their business goals.
          We believe in work with the accuracy and best quality.
          We want to be known as the reliable, innovative and user-friendly software service provider in IT industry.
        </p>
      </motion.div>

      {/* Right Side: Animated Hangings */}
      <div className="relative w-full md:w-1/2 h-[420px] flex items-start justify-center mt-10 md:mt-0 overflow-hidden">

      <div className="relative w-full md:w-1/2 h-[420px] flex items-start justify-center mt-10 md:mt-0">
      {/* Background line animation inside hanging section */}
<div className="absolute inset-0 pointer-events-none opacity-60">
  <svg
    className="absolute w-full h-full"
    viewBox="0 0 1400 900"
    preserveAspectRatio="none"
    fill="none"
  >
    <defs>
      <linearGradient id="lineFade2" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="100%" stopColor="#DBEAFE" />
      </linearGradient>

      <filter id="grayShadow2">
        <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#DBEAFE" floodOpacity="0.1" />
      </filter>
    </defs>

    {/* floating right → left animated line */}
    <motion.path
      variants={infiniteStroke}
      initial="hidden"
      animate={controls}
      d="M1200 250 H900 L820 330 H700 L620 280"
      stroke="url(#lineFade2)"
      strokeWidth="3"
      filter="url(#grayShadow2)"
      strokeLinecap="round"
    />

    <motion.path
      variants={infiniteStroke}
      initial="hidden"
      animate={controls}
      d="M1200 360 H900 L820 300 H700 L640 360"
      stroke="url(#lineFade2)"
      strokeWidth="3"
      filter="url(#grayShadow2)"
      strokeLinecap="round"
    />

    <motion.path
      variants={infiniteStroke}
      initial="hidden"
      animate={controls}
      d="M1200 480 H900 L820 430 H700 L640 480"
      stroke="url(#lineFade2)"
      strokeWidth="3"
      filter="url(#grayShadow2)"
      strokeLinecap="round"
    />
  </svg>
</div>

        <motion.div
          className="absolute left-[10%] top-0 flex flex-col items-center origin-top"
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
        >
          {/* String (attached to border) */}
          <div className="w-[2px] h-[140px] bg-gradient-to-b from-blue-400/80  to-transparent" />
          {/* Hanging Label */}
          <motion.div
            animate={{
              y: [0, 4, -4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }}
            className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-blue-400/80 to-purple-800/80 backdrop-blur-md text-white font-medium shadow-md shadow-gray-900"
          >
            Learning
          </motion.div>
        </motion.div>

        {/* Hanging 2*/}
        <motion.div
          className="absolute left-[30%] top-0 flex flex-col items-center origin-top"
          animate={{
            rotate: [0, -4, 4, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
        >
          <div className="w-[2px] h-[200px] bg-gradient-to-b from-blue-300/80   to-transparent" />
          <motion.div
            animate={{
              y: [0, 5, -5, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
            }}
            className="mt-2 px-7 py-2 rounded-full bg-gradient-to-r from-blue-400/80 to-purple-800/80 backdrop-blur-md text-white font-medium shadow-md shadow-gray-900"
          >
            Programming
          </motion.div>
        </motion.div>

        {/* Hanging 3 - Simplifying */}
        <motion.div
          className="absolute right-[-5%] top-0 flex flex-col items-center origin-top"
          animate={{
            rotate: [0, 3, -3, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut",
          }}
        >
          <div className="w-[2px] h-[130px] bg-gradient-to-b from-blue-300/80  to-transparent" />
          <motion.div
            animate={{
              y: [-5, 4, -4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            }}
            className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500/80 to-purple-800/80 backdrop-blur-md text-white font-medium shadow-md shadow-gray-900"
          >
            Simplifying
          </motion.div>
        </motion.div>
              {/* 4 */}
<motion.div
  className="absolute right-[-40%] top-[0] flex flex-col items-center origin-top"
  animate={{
    rotate: [0, -4, 4, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 3,
    ease: "easeInOut",
  }}
>
  <div className="w-[2px] h-[180px] bg-gradient-to-b from-blue-300/80  to-transparent" />
  <motion.div
    animate={{
      y: [0, 9, 4, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 5,
      ease: "easeInOut",
    }}
    className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500/80 to-purple-800/80 backdrop-blur-md text-white font-medium shadow-md shadow-gray-900"
  >
    Innovation
  </motion.div>
</motion.div>
{/* 5 */}
<motion.div
  className="absolute right-[-30%] top-[0] flex flex-col items-center origin-top"
  animate={{
    rotate: [0, -4, 4, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 3,
    ease: "easeInOut",
  }}
>
  <div className="w-[2px] h-[250px] bg-gradient-to-b from-blue-300/80  to-transparent" />
  <motion.div
    animate={{
      y: [0, 9, 4, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 5,
      ease: "easeInOut",
    }}
    className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500/80 to-purple-800/80 backdrop-blur-md text-white font-medium shadow-md shadow-gray-900"
  >
    Customer-Focused
  </motion.div>
</motion.div>
      </div>
</div>
      {/* Glowing Background Accent */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-blue-500/10 blur-3xl rounded-full top-0 right-0"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
