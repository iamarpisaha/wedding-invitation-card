import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

function Footer() {
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: true,
  });

  return (
    <footer ref={ref} className="footer-section">
      <motion.div
        className="footer-content"
        initial={{ y: 50, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="blessing-bengali">
          আপনার উপস্থিতি আমাদের আনন্দকে পূর্ণ করবে
        </p>
        <p className="blessing-english">
          Your presence will make our celebration complete
        </p>

        <div className="decorative-line" />

        {/* <p className="signature">With love and regards</p> */}

        <p className="copyright">25th January, 2026 </p>
      </motion.div>
    </footer>
  );
}

export default Footer;
