import React from 'react'
import './Services.css';
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Clients() {
  const [cards, setCards] = useState([1, 2, 3, 4, 5]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const updated = [...prev];
        const first = updated.shift();
        updated.push(first);
        return updated;
      });
    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide italic bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-800 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(80,120,255,0.35)]animate-fadeUp mb-0">
		Our Clients</h1>
		<p className='m-3 text-gray-800 text-lg'>A better velocity to the business</p>
    <div className="w-full flex justify-center py-10 overflow-hidden">
      
      {/* Container Row */}
      <div className="flex gap-6 transition-all duration-[1500ms] ease-in-out">

        {cards.map((card, index) => (
          <motion.div
            key={card}
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: index * 0.2, ease: "easeInOut" }}
          whileHover={{ scale: 1.15 }}
            className={`
              feature-card
              transition-all duration-[1500ms] ease-in-out
              ${index === 2 ? "scale-125 z-20" : "scale-100 opacity-80"}
            `}
          >
            {/* ICON + content */}
            <div className="w-[40px] h-[40px] animate-float icon-wrap ">
            {card === 1 && (<svg viewBox="0 0 24 24" className="icon">
  <path d="M4 3h14a2 2 0 0 1 2 2v16l-4-2-4 2-4-2-4 2V5a2 2 0 0 1 2-2z" fill="currentColor" />
</svg>
)}
            {card === 2 && (<svg viewBox="0 0 24 24" className="icon">
  <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 6l-4 12" stroke="currentColor" strokeWidth="2" fill="none" />
</svg>
)}
            {card === 3 && (<svg viewBox="0 0 24 24" className="icon">
  <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12c.5.5 1 1.5 1 2v1h6v-1c0-.5.5-1.5 1-2A7 7 0 0 0 12 2z" fill="currentColor" />
</svg>
)}
            {card === 4 && (<svg viewBox="0 0 24 24" className="icon">
  <path d="M12 2l4 4-3 3-3-3 2-4zm-2 8l6 6-2 6-4-4-4 4 2-6z" fill="currentColor" />
</svg>
)}
            {card === 5 && (<svg viewBox="0 0 24 24" className="icon">
  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none"/>
  <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" strokeWidth="2" fill="none" />
</svg>
)}
            </div>
          </motion.div>
        ))}

      </div>

    </div>
    </div>
  );
}

<style>
{`
.icon-wrap svg {
  width: 40px;
  height: 40px;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

`}
</style>

// /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// AnimatedCards.jsx
// import { motion } from "framer-motion";
// import { useState, useEffect } from "react";

// // ---------------------
// // POSITION CONFIG
// // ---------------------
// const stagePositions = {
//   s1: [
//     { x: 150, y: 106, rotate: 0 },
//     { x: 150, y: 106, rotate: 0 },
//     { x: 150, y: 106, rotate: 0 },
//     { x: 150, y: 106, rotate: 0 },
//     { x: 150, y: 106, rotate: 0 },
//   ],

//   s2: [
//     { x: 150, y: -80, rotate: -40 },
//     { x: 340, y: 45, rotate: -40 },
//     { x: 300, y: 260, rotate: -40 },
//     { x: 0, y: 260, rotate: -40 },
//     { x: -40, y: 45, rotate: -40 },
//   ],

//   s3: [
//     { x: -40, y: 45, rotate: -20 },
//     { x: 150, y: -80, rotate: -20 },
//     { x: 340, y: 45, rotate: -20 },
//     { x: 300, y: 260, rotate: -20 },
//     { x: 0, y: 260, rotate: -20 },
//   ],

//   s4: [
//     { x: 0, y: 260, rotate: 0 },
//     { x: -40, y: 45, rotate: 0 },
//     { x: 150, y: -80, rotate: 0 },
//     { x: 340, y: 45, rotate: 0 },
//     { x: 300, y: 260, rotate: 0 },
//   ],
// };

// const stageCycle = ["s1", "s2", "s3", "s4", "s3", "s2"];

// export default function CardAnimation() {
//   const [stageIndex, setStageIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false); // 🔥 NEW
//   const currentStage = stageCycle[stageIndex];

//   // ---------------------
//   // AUTO-ANIMATION + PAUSE
//   // ---------------------
//   useEffect(() => {
//     if (isPaused) return; // 🔥 stop animation during hover

//     const isStage4 = currentStage === "s4";

//     const timer = setTimeout(() => {
//       setStageIndex((prev) => (prev + 1) % stageCycle.length);
//     }, isStage4 ? 3000 : 1600);

//     return () => clearTimeout(timer);
//   }, [currentStage, isPaused]);

//   const cards = [
//     { id: 1, svg: <BookIcon /> },
//     { id: 2, svg: <DotsIcon /> },
//     { id: 3, svg: <StackIcon /> },
//     { id: 4, svg: <FolderIcon /> },
//     { id: 5, svg: <PolygonIcon /> },
//   ];

//   return (
//     <div className="m-12">
//       <div className="text-center mb-12 mt-12">
//         <h1 className="text-xl md:text-3xl font-extrabold tracking-wide italic bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-300 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(80,120,255,0.35)] animate-fadeUp">
//           Our Clients
//         </h1>
//         <p>A better velocity to the business</p>
//       </div>

//       <div className="relative w-[400px] h-[350px] mx-auto select-none mt-10">
//         {cards.map((card, index) => (
//           <motion.div
//             key={card.id}
//             animate={{
//               x: stagePositions[currentStage][index].x,
//               y: stagePositions[currentStage][index].y,
//               rotate: stagePositions[currentStage][index].rotate,
//               opacity: currentStage === "s1" ? 0.3 : 1,
//               scale: currentStage === "s1" ? 0.5 : 1,
//             }}
//             transition={{
//               duration: 1.7,
//               ease: "easeInOut",
//             }}
//             className="absolute"
//             onHoverStart={() => setIsPaused(true)}   // 🔥 pause all
//             onHoverEnd={() => setIsPaused(false)}     // 🔥 resume all
//           >
//             <Card card={card} showContent={currentStage !== "s1"} />
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ---------------------
// // CARD COMPONENT
// // ---------------------

// function Card({ card, showContent }) {
//   return (
//     <div className="bg-gradient-to-r from-[#0a0a1a] to-[#111132] shadow-xl rounded-2xl p-5 w-[100px] flex flex-col items-center text-center transition-all duration-500 m-12">
//       <div className="icon-wrap">{card.svg}</div>

//       {showContent && (
//         <>
//           <a href="" className="text-[10px] text-blue-500 underline">
//             Learn more
//           </a>
//         </>
//       )}
//     </div>
//   );
// }

// // ---------------------
// // SVG ICONS
// // ---------------------

// function BookIcon() {
//   return (
//     <svg viewBox="0 0 24 24" className="w-8 h-8">
//       <path d="M7 2h10a2 2 0 0 1 2 2v16l-7-3-7 3V4a2 2 0 0 1 2-2z" fill="currentColor" />
//     </svg>
//   );
// }

// function DotsIcon() {
//   return (
//     <svg viewBox="0 0 24 24" className="w-8 h-8">
//       <path d="M3 4h18v14H3z" fill="currentColor" />
//       <circle cx="8" cy="9" r="2" fill="black" />
//       <circle cx="12" cy="9" r="2" fill="black" />
//       <circle cx="16" cy="9" r="2" fill="black" />
//     </svg>
//   );
// }

// function StackIcon() {
//   return (
//     <svg viewBox="0 0 24 24" className="w-8 h-8">
//       <path d="M5 3h14v4H5zM5 10h14v11H5z" fill="currentColor" />
//     </svg>
//   );
// }

// function FolderIcon() {
//   return (
//     <svg viewBox="0 0 24 24" className="w-8 h-8">
//       <path d="M3 3h18v10H3zM7 13v8l5-4 5 4v-8" fill="currentColor" />
//     </svg>
//   );
// }

// function PolygonIcon() {
//   return (
//     <svg viewBox="0 0 24 24" className="w-8 h-8">
//       <path d="M12 3l9 6-9 6-9-6zM3 14h18v7H3z" fill="currentColor" />
//     </svg>
//   );
// }
