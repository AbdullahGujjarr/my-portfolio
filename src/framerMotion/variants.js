export const easeOut = [0.22, 1, 0.36, 1];

export const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: easeOut },
  },
});
