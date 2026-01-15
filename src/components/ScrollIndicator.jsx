import { motion, useScroll } from "framer-motion";

function ScrollIndicator() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export default ScrollIndicator;
