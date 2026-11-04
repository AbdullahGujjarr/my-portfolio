import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { pauseScroll, resumeScroll } from "../../lib/smoothScroll";
import { easeOut } from "../../framerMotion/variants";

const controlClass =
  "h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-full bg-white/10 text-white text-xl hover:bg-white/20 transition-colors duration-200";

const Lightbox = ({ images, index, onChange, onClose }) => {
  const closeRef = useRef(null);
  const isOpen = index !== null;

  const step = useCallback(
    (delta) => onChange((index + delta + images.length) % images.length),
    [index, images.length, onChange]
  );

  useEffect(() => {
    if (!isOpen) return;

    const trigger = document.activeElement;
    pauseScroll();
    closeRef.current?.focus();

    return () => {
      resumeScroll();
      trigger?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, step, onClose]);

  const image = isOpen ? images[index] : null;

  const stepFromClick = (e, delta) => {
    e.stopPropagation();
    step(delta);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Project screenshots"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex flex-col bg-black/90 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4 p-4">
            <p className="text-sm text-white/70">
              {index + 1} / {images.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={controlClass}
            >
              <FiX />
            </button>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-between gap-2 md:gap-4 px-2 md:px-4">
            <button
              type="button"
              onClick={(e) => stepFromClick(e, -1)}
              aria-label="Previous screenshot"
              className={controlClass}
            >
              <FiChevronLeft />
            </button>

            <div className="flex-1 min-w-0 h-full flex items-center justify-center">
              <motion.img
                key={image.src}
                src={image.src}
                alt={image.alt}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: easeOut }}
                className="max-h-full max-w-full rounded-xl object-contain"
              />
            </div>

            <button
              type="button"
              onClick={(e) => stepFromClick(e, 1)}
              aria-label="Next screenshot"
              className={controlClass}
            >
              <FiChevronRight />
            </button>
          </div>

          <p className="p-4 text-center text-sm text-white/80">{image.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default Lightbox;
