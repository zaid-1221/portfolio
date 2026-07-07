import { useRef, useLayoutEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion';
import Hero from './Hero';
import Skills from './Skills';
import ProfileFlipCard from './ProfileFlipCard';

const STICKY_TOP = 200;

export default function HeroSkillsGroup() {
  const containerRef = useRef(null);
  const heroCardRef = useRef(null);
  const flyCardRef = useRef(null);
  const stickyRef = useRef(null);
  const baseX = useMotionValue(0);
  const baseY = useMotionValue(0);
  const [cardReady, setCardReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const measureAlignment = useCallback(() => {
    const anchor = heroCardRef.current;
    const fly = flyCardRef.current;
    const sticky = stickyRef.current;
    if (!anchor || !fly || !sticky) return;

    const a = anchor.getBoundingClientRect();
    const s = sticky.getBoundingClientRect();
    const flyH = fly.offsetHeight;

    const naturalCenterX = s.left + s.width / 2;
    const naturalCenterY = s.top + flyH / 2;

    baseX.set(a.left + a.width / 2 - naturalCenterX);
    baseY.set(a.top + a.height / 2 - naturalCenterY);
    setCardReady(true);
  }, [baseX, baseY]);

  useLayoutEffect(() => {
    measureAlignment();

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(measureAlignment);
    });

    const timers = [50, 150, 400].map((ms) => setTimeout(measureAlignment, ms));

    window.addEventListener('resize', measureAlignment);
    window.addEventListener('load', measureAlignment);
    document.fonts?.ready?.then(measureAlignment);

    const observer = new ResizeObserver(measureAlignment);
    if (heroCardRef.current) observer.observe(heroCardRef.current);
    if (stickyRef.current) observer.observe(stickyRef.current);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', measureAlignment);
      window.removeEventListener('load', measureAlignment);
      observer.disconnect();
    };
  }, [measureAlignment]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -40]);

  const imageX = useTransform([scrollYProgress, baseX], ([progress, offsetX]) => {
    let scrollPart = 0;
    if (progress > 0.05) {
      const t = Math.min((progress - 0.05) / (0.32 - 0.05), 1);
      scrollPart = t * (typeof window !== 'undefined' ? window.innerWidth * 0.27 : 0);
    }
    return offsetX + scrollPart;
  });
  const imageY = useTransform([scrollYProgress, baseY], ([progress, offsetY]) => {
    return progress <= 0.32 ? offsetY * (1 - progress / 0.32) : 0;
  });
  const imageScale = useTransform(scrollYProgress, [0.05, 0.32, 1], [1, 1.04, 1]);
  const imageRotateY = useTransform(scrollYProgress, [0.12, 0.55], [0, 180]);
  const imageRotate = useTransform(scrollYProgress, [0.26, 0.34, 0.48], [0, 9, 0]);

  return (
    <div ref={containerRef} className="relative bg-[#dbdbdb]">
      <div className="hidden lg:block pointer-events-none absolute inset-0 z-30">
        <div
          ref={stickyRef}
          className="sticky flex justify-center"
          style={{ top: `${STICKY_TOP}px` }}
        >
          <motion.div
            ref={flyCardRef}
            style={{
              x: imageX,
              y: imageY,
              scale: imageScale,
              rotate: imageRotate,
              transformStyle: 'preserve-3d',
              opacity: cardReady ? 1 : 0,
            }}
            className="pointer-events-auto"
          >
            <ProfileFlipCard rotateY={imageRotateY} />
          </motion.div>
        </div>
      </div>

      <Hero scrollFly heroOpacity={heroOpacity} heroY={heroY} heroCardRef={heroCardRef} />

      <div className="hidden lg:block h-[28vh]" aria-hidden="true" />

      <Skills scrollFly />
    </div>
  );
}
