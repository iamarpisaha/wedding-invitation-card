import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import coupleImage from "../assets/images/bor-bou-image.png";
import "./CoupleImage.css";

function CoupleImage() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section ref={ref} className="couple-image-section">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        {/* <h1 className="couple-image-text">শুভ পরিণয়</h1> */}
        <img src={coupleImage} alt="couple-image" />
      </motion.div>
    </section>
  );
}

export default CoupleImage;
