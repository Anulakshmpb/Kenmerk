import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import church from "../IMAGE/chrch.webp";

const rightCardInitial = { opacity: 0, x: -110, scale: 0.9 };
const rightCardFinal = { opacity: 1, x: 10, scale: 1 };
const rightCardFinalReversed = { opacity: 1, x:20, scale: 1 };
const leftCardInitial = { opacity: 0, x: 290, scale: 0.9 };
const leftCardFinal = { opacity: 1, x: -20, scale: 1 };
export default function Section() {

 return (

	<div className='mt-12'>
		<h1 className='relative text-4xl md:text-5xl font-heading font-bold italic bg-gradient-to-r from-blue-800 to-purple-900 text-transparent bg-clip-text mb-5'>
			Our Products</h1>
		<p className='text-gray-900 mt-6 font-semibold text-lg'>Expanding possibilities of better tomorrow</p>
    <div className="w-full flex flex-col items-center gap-10 py-10">

      {/* ================= ROW 1 ================= */}
      <AnimatedRow
        leftCard={{
          initial: leftCardInitial,
          final: leftCardFinal,
          title: "Divine Connect",
          text: `Divine Connect, the ultimate solution for seamless church administration. With our beautifully designed and user-friendly application, we aim to simplify and enhance the way your church manages its operations. Whether you're a small community church or a large religious organization, Divine Connect, is tailored to meet all your administrative needs.`,
        }}
        rightImage={{
		src:"https://i.ytimg.com/vi/KWuZdD1aDPo/maxresdefault.jpg",
		initial: rightCardInitial,
        final: rightCardFinal,}}
      />

      {/* ================= ROW 2 ================= */}
      <AnimatedRow
        reverse
        leftCard={{
		initial:{ opacity: 0, x: 290, scale: 0.9 },
		final:{ opacity: 1, x: 10, scale: 1 } ,
        title: "Teach Bay",
        text: `Teach Bay, the comprehensive educational institution administration application designed to streamline and elevant the management of schools, colleges, and universities. With its elegant and intuitive interface, Teach Bay empowers educational institutions to enhance efficiency, communication, and collaboration, creating a conducive environment for academic excellence.`,
        }}
        rightImage={{
			src: church,
			initial:{ opacity: 0, x: -110, scale: 0.9 }  ,
            final: { opacity: 1, x: -20, scale: 1 },
		  }}
      />

      {/* ================= ROW 3 ================= */}
      <AnimatedRow
        leftCard={{
          initial: leftCardInitial,
          final: leftCardFinal,
          title: "Fit Hub",
          text: `FitHub, the ultimate gym administration application designed to revolutionize the way you manage your fitness center. With its sleek and intuitive interface, Fithub empowers gym owners, managers, and trainers to streamline their operations and provide an exceptional experience for their members.`,
        }}
        rightImage={{
			src: church,
			initial: rightCardInitial,
			final: rightCardFinal,
		  }}
      />
    </div> </div>
  );
}


// ⭐ Reusable Row Component
function AnimatedRow({ leftCard, rightCard, leftImage, rightImage, reverse }) {

  const rowRef = useRef(null);
  const isInView = useInView(rowRef, { margin: "-100px 0px", once: false });

  return (
    <div
      ref={rowRef}
      className={`flex items-start animate-float gap-2 ${
        reverse ? "flex-row-reverse" : ""
      }`}
    >
     
      {leftCard && (
        <Card
          isInView={isInView}
          initial={leftCard.initial}
          final={leftCard.final}
          title={leftCard.title}
          text={leftCard.text}
        />
      )}

      {leftImage && (
        <ImageCard
          isInView={isInView}
          initial={rightCardInitial}
          final={rightCardFinal}
          img={leftImage}
        />
      )}

      {rightImage && (
        <ImageCard
          isInView={isInView}
          initial={rightImage.initial}  
          final={rightImage.final}  
          img={rightImage}
        />
      )}

      {rightCard && (
        <Card
          isInView={isInView}
          initial={rightCard.initial}
          final={rightCard.final}
          title={rightCard.title}
          text={rightCard.text}
        />
      )}
    </div>
  );
}

function Card({ isInView, initial, final, title, text }) {
  return (
    <motion.div
      initial={initial}
      animate={isInView ? final : initial}
      transition={{ duration: 1.8, ease: "easeInOut" }}
      className="w-[550px] h-[23rem] bg-gradient-to-r from-[#272762] to-[#2a2a56] rounded-2xl p-10 relative overflow-hidden shadow-[0_0_25px_rgba(33,33,34,0.7)]
        border border-white/10 backdrop-blur-xl before:content-[''] before:absolute before:top-0 before:left-0 before:h-full
        before:w-full before:bg-[rgba(99,150,239,0.1)] before:blur-[30px] before:animate-shine"
    >
      <h2 className="text-2xl font-semibold mb-5 text-center bg-gradient-to-r from-blue-200 to-purple-500 bg-clip-text text-transparent">
        {title}
      </h2>
      <p className="text-gray-100 text-md leading-relaxed mb-3">{text}</p>
      <a className="text-gray-200 hover:text-black text-md transition-colors">
        Learn more →
      </a>
    </motion.div>
  );
}


function ImageCard({ isInView, initial, final, img }) {
  return (
    <motion.div
      initial={initial}
      animate={isInView ? final : initial}
      transition={{ duration: 1.8, ease: "easeInOut" }}
      className="w-[650px] h-[23rem] rounded-2xl overflow-hidden bg-gradient-to-r from-[#0a0a1a] to-[#111132] shadow-[0_0_20px_rgba(25,25,26,0.6)] border border-gray-500"
    >
      <img
        src={church}
        alt="Card"
        className="rounded-2xl object-cover hover:scale-105 transition-transform duration-500"
      />
    </motion.div>
  );
}
