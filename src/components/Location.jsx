import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaMapMarkerAlt, FaDirections } from "react-icons/fa";
import "./Location.css";
import { FaFeatherPointed } from "react-icons/fa6";
import { MdCall } from "react-icons/md";

function Location() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section ref={ref} className="location-section">
      <div className="section-content">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <FaMapMarkerAlt className="section-icon" />
          <h2 className="section-title">স্থান ও যোগাযোগ</h2>
          <p className="section-subtitle">Venue & Contact Details</p>
        </motion.div>

        <motion.div
          className="map-card"
          initial={{ x: -100, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.063488762403!2d88.459265!3d23.816341299999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f96a42a3123391%3A0xdb947cab153bf8b4!2sMahadebi%20Bhandar!5e0!3m2!1sen!2sin!4v1768406483871!5m2!1sen!2sin"
              height="450"
              style={{ border: 0, width: "100%" }}
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <motion.a
            href="https://maps.app.goo.gl/pYK4DgWJqcSCmjrg8"
            target="_blank"
            rel="noopener noreferrer"
            className="map-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDirections /> Open in Google Maps
          </motion.a>
        </motion.div>

        <motion.div
          className="contact-card"
          initial={{ x: 100, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h2>যোগাযোগ করুন</h2>
          <div className="contact-list">
            <div>
              <FaFeatherPointed className="feather-icon" />
              <p>Niladri Biswas</p>
              <FaFeatherPointed className="feather-icon" />
            </div>
            <div>
              <motion.a
                className="contact-item"
                href="tel:+918926652665"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MdCall className="card-icon" />
                <span>+91 8926652665</span>
              </motion.a>
              {/* <motion.a
                className="contact-item"
                href="tel:+916297253682"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MdCall className="card-icon" />
                <span>+91 6297253682</span>
              </motion.a> */}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Location;
