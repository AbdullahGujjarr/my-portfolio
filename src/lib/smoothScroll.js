import Lenis from "lenis";

const NAV_OFFSET = -88;

let lenis = null;

export const startSmoothScroll = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  lenis = new Lenis({ lerp: 0.11 });

  let frame;
  const loop = (time) => {
    lenis.raf(time);
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    lenis.destroy();
    lenis = null;
  };
};

export const scrollToSection = (id) => {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, {
      offset: NAV_OFFSET,
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    window.scrollTo({ top });
  }
};

export const pauseScroll = () => {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
};

export const resumeScroll = () => {
  lenis?.start();
  document.documentElement.style.overflow = "";
};
