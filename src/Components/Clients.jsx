import { motion } from "framer-motion";

export default function FloatingCards() {
  const cardAnimation = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="flex gap-6 justify-center items-center py-10">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          variants={cardAnimation}
          initial="initial"
          animate="animate"
          whileHover={{ scale: 1.08, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
          className="w-64 h-40 p-6 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg"
        >
          <p className="text-black text-lg font-semibold">Card {i}</p>
          <p className="m-5">Learn more... </p>
        </motion.div>
      ))}
    </div>
  );
}
