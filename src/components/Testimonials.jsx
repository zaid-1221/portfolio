import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials, profile } from '../data/content';

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="fill-[#ff8a00] text-[#ff8a00]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-10 max-w-6xl">
        <p className="section-label mb-3">/ Community Trust</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12">Testimonials</h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-8 md:p-12 text-center mb-10 max-w-3xl mx-auto"
        >
          <p className="text-lg md:text-xl text-[#444] leading-relaxed italic mb-6">
            &ldquo;Working with {profile.firstName} was a game-changer for our brand. The attention to detail, performance, and creative vision exceeded every expectation.&rdquo;
          </p>
          <p className="font-display font-semibold">{profile.firstName} {profile.lastName}</p>
          <p className="text-sm text-[#6b6b6b]">{profile.title}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card p-5"
            >
              <Stars count={t.rating} />
              <p className="text-sm text-[#444] leading-relaxed mt-3 mb-4">&ldquo;{t.text}&rdquo;</p>
              <p className="text-sm font-semibold">{t.name}</p>
              <p className="text-xs text-[#999]">{t.role}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
