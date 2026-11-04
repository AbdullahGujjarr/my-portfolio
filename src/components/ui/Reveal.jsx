import { motion } from "framer-motion";
import { fadeUp } from "../../framerMotion/variants";

const Reveal = ({ children, delay = 0, className }) => {
  return (
    <motion.div
      variants={fadeUp(delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
