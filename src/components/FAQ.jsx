import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/content';

function FaqAnswer({ item }) {
  if (item.blocks) {
    return (
      <div className="space-y-3">
        {item.blocks.map((block, i) => {
          if (block.type === 'p') {
            return <p key={i}>{block.text}</p>;
          }
          if (block.type === 'ul') {
            return (
              <ul key={i} className="list-disc pl-5 space-y-1">
                {block.items.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            );
          }
          return null;
        })}
      </div>
    );
  }

  return <p className="whitespace-pre-line">{item.a}</p>;
}

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="rounded-[50px] border border-[#dbdbdb] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-[18px] text-left group"
      >
        <span className="text-[#141617] font-normal tracking-[-0.5px] text-sm md:text-base leading-snug pr-4">
          {item.q}
        </span>
        <span className="shrink-0 text-black" aria-hidden="true">
          {open ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 text-sm text-[#7a7a7a] leading-relaxed pr-10">
              <FaqAnswer item={item} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="faq" className="pt-[5%] px-[5%] pb-0 bg-[#dbdbdb]">
      <div className="container mx-auto max-w-[1065px]">
        <p className="section-label mb-3">/ Common questions and answers</p>
        <h2 className="font-display text-3xl md:text-5xl font-normal tracking-tight text-[#333] mb-8 md:mb-10">
          Frequently Asked <span className="text-[#e27500]">Questions</span>
        </h2>

        <div className="space-y-2.5 mb-[10%]">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
