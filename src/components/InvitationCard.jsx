import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import invitationCard from "../assets/images/invitationCard.webp";
import "./InvitationCard.css";

function InvitationCard() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section ref={ref} className="invitation-card-section">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <img src={invitationCard} alt="invitation-card" />
      </motion.div>
    </section>
  );
}

export default InvitationCard;
