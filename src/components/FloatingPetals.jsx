import { motion } from "framer-motion";

function FloatingPetals() {
  const petals = Array.from({ length: 25 }, (_, i) => i);
  const shapes = ["blob", "diamond", "petal"];

  return (
    <div className="petals-container">
      {petals.map((petal, i) => (
        <motion.div
          key={petal}
          className={`${shapes[i % shapes.length]}`}
          initial={{
            y: -200,
            x: Math.random() * window.innerWidth,
            rotate: 0,
            opacity: 0.6,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: [
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
            ],
            rotate: 360,
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: Math.random() * 5 + 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
          style={{
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export default FloatingPetals;
