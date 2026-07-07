import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import video from "../assets/fortfolio-bg.mp4";
import myImage from "../assets/my-image.jpeg";
import myImage2 from "../assets/hero.png";

export default function HeroAbout() {
  const containerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkSize = () => setIsDesktop(window.innerWidth >= 768);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Fade out Hero texts when scrolling down
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Main Image transformations
  const desktopImageX = useTransform(scrollYProgress, [0.1, 0.25], ["0%", "85%"]);
  const desktopImageScale = useTransform(scrollYProgress, [0.1, 0.25, 1], [1, 1.15, 1.05]);
  const desktopBorderRadius = useTransform(scrollYProgress, [0.1, 0.25], ["200px 200px 24px 24px", "24px 24px 24px 24px"]);
  const desktopRotateY = useTransform(scrollYProgress, [0.15, 0.85], [0, 180]);

  const mobileImageX = useTransform(scrollYProgress, [0, 1], ["0%", "0%"]);
  const mobileImageScale = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const mobileBorderRadius = useTransform(scrollYProgress, [0, 1], ["24px", "24px"]);
  const mobileRotateY = useTransform(scrollYProgress, [0.15, 0.85], [0, 180]);

  const imageX = isDesktop ? desktopImageX : mobileImageX;
  const imageScale = isDesktop ? desktopImageScale : mobileImageScale;
  const imageBorderRadius = isDesktop ? desktopBorderRadius : mobileBorderRadius;
  const imageRotateY = isDesktop ? desktopRotateY : mobileRotateY;

  const innerParallaxY = useTransform(scrollYProgress, [0, 1], ["-10%", "15%"]);

  return (
    <section ref={containerRef} className="relative w-full">
      <div className="container mx-auto px-6 md:px-12">
        <video
          src={video}
          className="absolute inset-0 w-full object-cover z-0"
          autoPlay loop muted
          style={{ maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' }}
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(180deg, rgba(240, 240, 240, 0.7) 0%, var(--awb-color1) 95%)',
            maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
          }}
        />
        <div className="grid grid-cols-1 md:grid-cols-12 relative">


          {/* ==== HERO LEFT ==== */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="md:col-span-4 flex flex-col justify-center items-end min-h-[100vh] z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <a href="#personal-details" className="block text-lg text-zinc-600 hover:text-zinc-900 transition-colors leading-relaxed mb-4 max-w-xs cursor-pointer underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700">
                About
              </a>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-white mb-6 leading-[1.1]">
                Zaid Ali
              </h1>


            </motion.div>
          </motion.div>

          {/* ==== CENTER/RIGHT STICKY MAIN IMAGE ==== */}
          <div className="md:col-span-4 md:col-start-5 md:row-start-1 md:row-span-3 relative z-0">
            <div className="md:sticky md:top-0 h-[60vh] md:h-screen w-full flex items-center justify-center pt-16 md:pt-0" style={{ perspective: '1200px' }}>
              <motion.div
                style={{
                  x: imageX,
                  scale: imageScale,
                  rotateY: imageRotateY,
                  transformStyle: 'preserve-3d'
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[280px] md:max-w-[275px] mx-auto aspect-[3/4] md:h-auto relative group"
              >
                {/* FRONT SIDE */}
                <div
                  className="absolute inset-0 glass shadow-2xl rounded-4xl bg-gray-100 dark:bg-[#050505]"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                  <div className="w-full h-full overflow-hidden rounded-[inherit]">
                    <img src={myImage} alt="Back" className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* BACK SIDE */}
                <div
                  className="absolute inset-0 glass shadow-2xl rounded-4xl bg-gray-200 dark:bg-[#0a0a0a]"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="w-full h-full overflow-hidden rounded-[inherit]">
                    <img src={myImage2} alt="Front" className="w-full h-full object-cover" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ==== HERO RIGHT ==== */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="md:col-span-4 flex flex-col justify-center align-center min-h-[100vh] z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-zinc-500 text-left dark:text-white/40 text-sm uppercase tracking-widest mb-4 mr-16">SPECIALIST
              </p>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-white mb-6 leading-[1.1]">
                Web Developer
              </h1>
            </motion.div>
          </motion.div>

          {/* ==== ABOUT SECTION ==== */}
          <div className="md:col-span-6 md:col-start-1 md:row-start-2 relative z-10 pt-[20vh] pb-[40vh] flex flex-col gap-[80vh] md:gap-[100vh]">

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: false, margin: "-10%" }}
              className="sticky top-[15vh] w-full min-h-[60vh] rounded-[2rem] glass p-8 md:p-12 flex flex-col justify-center shadow-2xl bg-white/60 dark:bg-black/60 backdrop-blur-xl border border-black/10 dark:border-white/10"
            >
              <div className="flex items-center space-x-4 flex-nowrap whitespace-nowrap">
                <h2 className="text-sm uppercase tracking-widest text-zinc-500 dark:text-white/40 mb-0 flex-shrink-0">About Me</h2>
<p className="text-sm text-zinc-500 dark:text-white/40 uppercase tracking-widest mb-0 flex-shrink-0">Specialist</p>
              </div>
              <p className="text-3xl md:text-5xl leading-tight font-light text-zinc-800 dark:text-white/80 mb-12">
                I am a digital artisan crafting elevated experiences. With a profound focus on <span className="text-zinc-900 dark:text-white font-medium">performance</span>, <span className="text-zinc-900 dark:text-white font-medium">animations</span>, and <span className="text-zinc-900 dark:text-white font-medium">modern aesthetics</span>.
              </p>
              <div className="flex flex-wrap gap-8 mt-auto">
                <div className="flex flex-col">
                  <span className="text-5xl font-bold text-zinc-900 dark:text-white">5+</span>
                  <span className="text-xs text-zinc-500 dark:text-white/40 uppercase tracking-widest mt-3">Years Exp.</span>
                </div>
                <div className="w-px h-16 bg-black/10 dark:bg-white/10 hidden sm:block" />
                <div className="flex flex-col">
                  <span className="text-5xl font-bold text-zinc-900 dark:text-white">100+</span>
                  <span className="text-xs text-zinc-500 dark:text-white/40 uppercase tracking-widest mt-3">Projects</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: false, margin: "-10%" }}
              className="sticky top-[20vh] w-full aspect-square md:aspect-auto md:h-[60vh] rounded-[2rem] glass overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-black/10 dark:from-white/10 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <span className="px-5 py-2 rounded-full border border-black/20 dark:border-white/20 bg-white/50 dark:bg-black/50 backdrop-blur-md text-sm text-zinc-800 dark:text-white/80 uppercase tracking-widest">Design</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: false, margin: "-10%" }}
              className="sticky top-[25vh] w-full aspect-square md:aspect-auto md:h-[60vh] rounded-[2rem] glass overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 group"
            >
              <div className="absolute inset-0 bg-gradient-to-bl from-zinc-200 to-zinc-300 dark:from-zinc-900 dark:to-black transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
              <div className="absolute bottom-8 left-8">
                <span className="px-5 py-2 rounded-full border border-black/20 dark:border-white/20 bg-white/50 dark:bg-black/50 backdrop-blur-md text-sm text-zinc-800 dark:text-white/80 uppercase tracking-widest">Engineering</span>
              </div>
            </motion.div>

          </div>

          {/* ==== PERSONAL DETAILS SECTION ==== */}
          <div id="personal-details" className="md:col-span-6 md:col-start-1 md:row-start-3 relative z-10 py-32 flex flex-col justify-center min-h-[100vh]">
            <h2 className="text-sm uppercase tracking-widest text-zinc-500 dark:text-white/40 mb-6">Personal Details</h2>
            <p className="text-3xl md:text-5xl leading-tight font-light text-zinc-800 dark:text-white/80 mb-8">
              I am a digital artisan crafting elevated experiences. With a profound focus on <span className="text-zinc-900 dark:text-white font-medium">performance</span>, <span className="text-zinc-900 dark:text-white font-medium">animations</span>, and <span className="text-zinc-900 dark:text-white font-medium">modern aesthetics</span>.
            </p>
            <p className="text-lg text-zinc-600 dark:text-white/50 leading-relaxed mb-12">
              My journey involves bridging the gap between design and engineering, ensuring that every project is not only visually stunning but also technically flawless. I thrive on creating intuitive interfaces and immersive digital environments.
            </p>
            <div className="flex flex-wrap gap-8">
              <div className="flex flex-col">
                <span className="text-5xl font-bold text-zinc-900 dark:text-white">5+</span>
                <span className="text-xs text-zinc-500 dark:text-white/40 uppercase tracking-widest mt-3">Years Exp.</span>
              </div>
              <div className="w-px h-20 bg-black/10 dark:bg-white/10 hidden sm:block" />
              <div className="flex flex-col">
                <span className="text-5xl font-bold text-zinc-900 dark:text-white">100+</span>
                <span className="text-xs text-zinc-500 dark:text-white/40 uppercase tracking-widest mt-3">Projects</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
