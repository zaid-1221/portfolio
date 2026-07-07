import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects as projectList } from '../data/content';

export default function Projects() {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-10 max-w-6xl">
        <p className="section-label mb-3">/ Portfolio Projects</p>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Selected Work</h2>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#444] hover:text-[#ff8a00] transition-colors group"
          >
            View all projects
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projectList.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div
                className={`aspect-[4/3] rounded-[1.5rem] overflow-hidden border border-[#e8e8e8] bg-gradient-to-br ${project.gradient} mb-4 relative`}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/90 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all shadow-lg">
                  <ArrowUpRight size={20} className="text-[#1a1a1a]" />
                </div>
              </div>
              <div className="flex justify-between items-start px-1">
                <div>
                  <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-[#ff8a00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#6b6b6b]">{project.category}</p>
                </div>
                <span className="text-sm text-[#999]">{project.year}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
