import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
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
      ref={ref}
      className="relative w-max-6xl min-h-screen flex items-center justify-center py-20 px-6 "
    >
    
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-70">
        <svg
          className="absolute w-[84%] h-[152%]"
          viewBox="0 0 1400 900"
          preserveAspectRatio="none"
          shapeRendering="geometricPrecision"
          fill="none"
        >
         <defs>
  <linearGradient id="lineFade" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stopColor="#1D4ED8" />
    <stop offset="100%" stopColor="#DBEAFE" />
  </linearGradient>

  <filter id="grayShadow">
    <feDropShadow
      dx="2"
      dy="2"
      stdDeviation="3"
      floodColor="#DBEAFE"
      floodOpacity="0.1"
    />
  </filter>
</defs>


          {/* Left lines */}
          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M400 280 H260 L220 330 H140 L100 390"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M400 390 H260 L220 330 H140 L100 280"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M400 395 H260 L220 450 H140 L100 390"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M400 510 H260 L220 450 H140 L100 480"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M400 515 H260 L220 560 H140 L100 510"
            stroke="url(#lineFade)" 
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M400 620 H260 L220 560 H140 L100 620"
            stroke="url(#lineFade)" 
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          {/* Right lines */}
          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M1000 280 H1140 L1180 330 H1260 L1280 280 "
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M1000 390 H1140 L1180 330 H1260 L1300 390"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M1000 395 H1140 L1180 450 H1260 L1290 395"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M1000 510 H1140 L1180 450 H1260 L1300 510"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M1000 515 H1140 L1180 560 H1260 L1300 515"
            stroke="url(#lineFade)"
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />

          <motion.path
            variants={infiniteStroke}
            initial="hidden"
            animate={controls}
            d="M1000 620 H1140 L1180 560 H1260 L1300 620"
            stroke="url(#lineFade)" 
            strokeWidth="4"
            filter="url(#grayShadow)"
            strokeLinecap="round"
          />
        </svg>
      </div>

      
      <motion.div
        variants={{
          hidden: { opacity: 0, x: 100, scale: 0.95 },
          visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: { duration: 1.2, ease: "easeInOut" },
          },
        }}
        initial="hidden"
        animate={controls}
        whileHover={{
          scale: 1,
          transition: { duration: 9 },
        }}
        className="relative w-full md:w-1/2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-[22px] p-6 sm:p-8 md:p-10 shadow-lg shadow-grey 
hover:shadow-blue-600/40 hover:border-blue-400/40 transition-all duration-300 ease-out overflow-hidden"
      >
        
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 rounded-3xl blur-2xl"
          whileHover={{ opacity: 1 }}
        />

        <motion.h1
          className="relative text-4xl md:text-5xl font-extrabold tracking-tight
                     bg-gradient-to-r from-blue-900 to-purple-800 text-transparent bg-clip-text
                     drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Kenmerk Softwares
        </motion.h1>

        <motion.p
          className="relative text-gray-900 text-lg leading-relaxed tracking-wide font-light
                     drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Kenmerk Softwares is a premier IT company based in Wayanad, Kerala,
          providing professional website development, mobile application solutions,
          and custom software services. Our team of skilled developers specializes in
          React, Node.js, Android, and iOS platforms to deliver high-quality digital
          solutions tailored to your business needs.
          <br />
          <br />
          We help startups, small businesses, and enterprises enhance their online
          presence with responsive websites, scalable mobile apps, and seamless
          digital experiences. Whether you need a new website, a mobile application,
          or a complete software solution, Kenmerk Softwares is your partner for
          innovation and digital growth.
        </motion.p>
      </motion.div>
    </div>
  );
}


