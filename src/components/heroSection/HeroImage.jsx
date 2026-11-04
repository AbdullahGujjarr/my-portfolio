import { motion } from "framer-motion";
import { easeOut } from "../../framerMotion/variants";

const HeroImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: easeOut }}
      className="relative mx-auto w-full max-w-[300px] md:max-w-[420px]"
    >
      <img
        src="/images/portrait.webp"
        alt="Portrait of Abdullah with arms crossed"
        width={760}
        height={801}
        fetchPriority="high"
        className="w-full h-auto [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
      />
    </motion.div>
  );
};

export default HeroImage;
