import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { experiences, profile } from '../data/content';

function ExperienceRow({ exp, index, total }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'center 50%'],
  });

  const filter = useTransform(scrollYProgress, [0, 0.4, 1], [`blur(${Math.min(index * 3, 8)}px)`, `blur(${Math.min(index, 3)}px)`, 'blur(0px)']);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    [Math.max(0.15, 1 - index * 0.15), Math.max(0.5, 1 - index * 0.08), 1]
  );

  return (
    <motion.div ref={ref} style={{ filter, opacity }}>
      <div className="flex items-start justify-between gap-4 md:gap-6 mb-1 md:mb-1.5">
        <h3 className="font-display text-[17px] md:text-[22px] font-semibold leading-snug text-[#222] tracking-tight">
          {exp.role}
        </h3>
        <span className="text-sm text-[#777] shrink-0 pt-0.5 md:pt-1">{exp.period}</span>
      </div>
      <p className="text-sm text-[#777]">{exp.company}</p>
      {index < total - 1 && <div className="border-t border-[#e0e0e0] my-5" />}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20 bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-[5%] max-w-[1065px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10 mb-10 md:mb-14">
          <div className="md:w-[70%]">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="section-label mb-3 normal-case tracking-normal text-sm"
            >
              / Career
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#222] mb-3"
            >
              Work <span className="text-[#ff8a00]">Experience</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[#777] text-sm md:text-base"
            >
              My impact over the years.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:w-[30%] md:text-right shrink-0"
          >
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#ececec] text-[#222] text-sm font-medium hover:bg-[#e0e0e0] transition-colors"
            >
              Download CV
            </a>
          </motion.div>
        </div>

        <div>
          {experiences.map((exp, i) => (
            <ExperienceRow key={`${exp.role}-${exp.company}-${i}`} exp={exp} index={i} total={experiences.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
