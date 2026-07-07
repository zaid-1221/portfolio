import { motion } from 'framer-motion';
import { awards } from '../data/content';

export default function Awards() {
  return (
    <section className="py-20 md:py-28 bg-[#dbdbdb] border-y border-[#e8e8e8]">
      <div className="container mx-auto px-5 md:px-10 max-w-4xl">
        <p className="section-label mb-3">/ International Credibility</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Awards and Recognition</h2>
        <p className="text-[#6b6b6b] mb-12 max-w-2xl leading-relaxed">
          Recognition across leading platforms reflects both the work and the thinking behind it.
        </p>

        <div className="space-y-0">
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 py-5 border-b border-[#e8e8e8] last:border-0 items-center"
            >
              <h3 className="font-display text-lg font-semibold sm:col-span-1">{award.title}</h3>
              <p className="text-[#6b6b6b] text-sm">{award.org}</p>
              <p className="text-[#999] text-sm sm:text-right">{award.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
