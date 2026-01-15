import { motion, useScroll, useTransform } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import { useRef } from "react";
import "./Hero.css";

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section ref={ref} className="hero-section">
      <motion.div className="hero-content" style={{ y, opacity }}>
        <motion.h1
          className="groom-bride-name"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          নীলাদ্রি ও ঈশিতা
        </motion.h1>
        <motion.h1
          className="names-bibabo-divider"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          এর
        </motion.h1>
        <motion.h1
          className="bibaho-text"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          শুভ বিবাহ
        </motion.h1>
      </motion.div>
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        onClick={scrollToNext}
      >
        <FaChevronDown className="bounce" />
        <p>Scroll to explore</p>
      </motion.div>
      <div className="bottom-bg"></div>
    </section>
  );
}

export default Hero;
