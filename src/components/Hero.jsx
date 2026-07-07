import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/content';
import ProfileFlipCard from './ProfileFlipCard';

function LocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <span>
      {profile.location} - {time} GMT+5
    </span>
  );
}

export default function Hero({ scrollFly = false, heroOpacity, heroY, heroCardRef }) {
  const [flipped, setFlipped] = useState(false);

  const textMotionProps =
    scrollFly && heroOpacity
      ? { style: { opacity: heroOpacity, y: heroY } }
      : {};

  const CardPlaceholder = () => (
    <div
      className="w-[220px] h-[310px] sm:w-[250px] sm:h-[352px] lg:w-[270px] lg:h-[380px] invisible"
      aria-hidden="true"
    />
  );

  return (
    <section
      id="home"
      className="relative pt-24 pb-8 lg:pt-[calc(4%+5rem)] lg:pb-0 overflow-hidden lg:min-h-[75vh]"
    >
      <div
        className={`absolute inset-x-0 top-0 z-0 ${scrollFly ? 'h-full lg:h-[calc(100%+50vh)]' : 'inset-y-0'}`}
      >
        <video
          src={profile.videoBg}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(240,240,240,0.7) 0%, rgba(219,219,219,0.92) 55%, #dbdbdb 100%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-5 lg:px-[5%]">
        {/* Mobile / tablet stacked layout */}
        <div className="lg:hidden max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-8"
          >
            <ProfileFlipCard
              interactive
              flipped={flipped}
              onFlip={() => setFlipped((f) => !f)}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center"
          >
            <p className="text-sm text-[#8e8e8e] mb-1">{profile.heroLeftSubtitle}</p>
            <h1 className="font-display text-[clamp(2.75rem,12vw,4.5rem)] font-semibold leading-[0.95] tracking-tight uppercase">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-sm text-[#8e8e8e] mt-3">{profile.title}</p>
            <p className="text-sm text-[#8e8e8e] mt-2">
              <LocalTime />
            </p>
          </motion.div>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center min-h-[58vh] gap-x-4">
          <motion.div
            initial={scrollFly ? false : { opacity: 0, x: -30 }}
            animate={scrollFly ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-right"
            {...textMotionProps}
          >
            <p className="text-sm text-[#8e8e8e] mb-1">{profile.heroLeftSubtitle}</p>
            <h1 className="font-display text-[clamp(4rem,7vw,7.5rem)] font-semibold leading-[0.95] tracking-tight uppercase">
              {profile.firstName}
            </h1>
          </motion.div>

          <div ref={heroCardRef} className="flex justify-center">
            {scrollFly ? (
              <CardPlaceholder />
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
              >
                <ProfileFlipCard
                  interactive
                  flipped={flipped}
                  onFlip={() => setFlipped((f) => !f)}
                />
              </motion.div>
            )}
          </div>

          <motion.div
            initial={scrollFly ? false : { opacity: 0, x: 30 }}
            animate={scrollFly ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-left"
            {...textMotionProps}
          >
            <p className="text-sm text-[#8e8e8e] mb-1">{profile.title}</p>
            <h1 className="font-display text-[clamp(4rem,7vw,7.5rem)] font-semibold leading-[0.95] tracking-tight uppercase">
              {profile.lastName}
            </h1>
            <p className="text-sm text-[#8e8e8e] mt-3">
              <LocalTime />
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
