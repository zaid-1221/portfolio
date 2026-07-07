import { motion } from 'framer-motion';
import { profile } from '../data/content';

export default function ProfileFlipCard({
  rotateY,
  className = '',
  interactive = false,
  flipped = false,
  onFlip,
}) {
  const isMotionValue = rotateY && typeof rotateY === 'object' && 'get' in rotateY;

  const inner = (
    <motion.div
      className="relative w-full h-full"
      style={{
        transformStyle: 'preserve-3d',
        rotateY: isMotionValue ? rotateY : undefined,
        transform: !isMotionValue ? `rotateY(${flipped ? 180 : 0}deg)` : undefined,
      }}
    >
      <div
        className="absolute inset-0 rounded-[2rem] overflow-hidden border border-[#e8e8e8] shadow-xl bg-white"
        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      >
        <img src={profile.image} alt={profile.firstName} className="w-full h-full object-cover" />
      </div>

      <div
        className="absolute inset-0 rounded-[2rem] overflow-hidden border border-[#e8e8e8] shadow-xl bg-white"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
        }}
      >
        <img src={profile.heroImage} alt={`${profile.firstName} work`} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <h3 className="font-display text-2xl font-semibold">
            {profile.firstName} {profile.lastName}
          </h3>
          <p className="text-white/80 text-sm mt-1">{profile.title}</p>
        </div>
      </div>
    </motion.div>
  );

  const cardClass =
    'relative w-[220px] h-[310px] sm:w-[250px] sm:h-[352px] lg:w-[270px] lg:h-[380px] rounded-[2rem] ' +
    className;

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onFlip}
        className={`${cardClass} cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8a00]`}
        style={{ perspective: '1000px' }}
        aria-label="Flip profile image"
      >
        {inner}
      </button>
    );
  }

  return (
    <div className={cardClass} style={{ perspective: '1000px' }}>
      {inner}
    </div>
  );
}
