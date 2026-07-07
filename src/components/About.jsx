import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Calendar, Download, Star } from 'lucide-react';
import { profile, about } from '../data/content';

function SocialIcon({ label }) {
  const className = 'w-[15px] h-[15px]';

  switch (label) {
    case 'X':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
        </svg>
      );
    case 'Telegram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      );
    default:
      return null;
  }
}

function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  const partial = rating - fullStars;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => {
          if (i < fullStars) {
            return <Star key={i} size={14} className="fill-[#ff8a00] text-[#ff8a00]" />;
          }
          if (i === fullStars && partial > 0) {
            return (
              <span key={i} className="relative inline-flex">
                <Star size={14} className="text-[#ff8a00]/30" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${partial * 100}%` }}>
                  <Star size={14} className="fill-[#ff8a00] text-[#ff8a00]" />
                </span>
              </span>
            );
          }
          return <Star key={i} size={14} className="text-[#ff8a00]/30" />;
        })}
      </div>
      <p className="text-[15px] text-[#1a1a1a]">
        <span className="font-medium">{profile.rating}</span> / <span>5</span>
      </p>
    </div>
  );
}

export default function About() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const marqueeText = about.marquee.map((item) => `${item} /`).join('  ');

  return (
    <section id="about" className="py-16 md:py-20 bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-[5%] max-w-[1065px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pr-4"
          >
            <p className="section-label mb-3 normal-case tracking-normal text-sm">/ About Me</p>

            <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold leading-tight mb-5">
              <span className="text-[#ff8a00]">{about.headingHighlight}</span>{' '}
              {about.headingRest}
            </h2>

            <p className="text-[#444] leading-relaxed mb-5 text-base md:text-lg">{about.tagline}</p>

            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-[#444] leading-relaxed mb-5 text-base md:text-lg">
                {p}
              </p>
            ))}

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href={profile.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Calendar size={16} />
                Schedule a call
              </a>
              <button type="button" onClick={copyEmail} className="btn-outline">
                {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy email'}
              </button>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>

            <div className="mt-10">
              <StarRating rating={parseFloat(profile.rating)} />
              <h3 className="font-display text-xl font-semibold mt-3">
                Trusted by over {profile.clients} clients
              </h3>

              <div className="flex flex-wrap gap-2.5 mt-5">
                {profile.socials.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-9 h-9 rounded-[10px] border border-[#e8e8e8] bg-white text-[#1a1a1a] hover:bg-[#ff8a00] hover:border-[#ff8a00] hover:text-white transition-colors"
                  >
                    <SocialIcon label={label} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative lg:mt-0 mt-4"
          >
            <div className="rounded-[2rem] overflow-hidden border border-[#e8e8e8] shadow-lg aspect-[4/5] max-w-md mx-auto lg:ml-auto lg:mr-0">
              <img src={profile.heroImage} alt="About Zaid Ali" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>

        <div className="mt-12 md:mt-14 overflow-hidden">
          <div className="about-marquee flex whitespace-nowrap">
            <span className="about-marquee-content text-[#6b6b6b] text-sm md:text-base tracking-wide">
              {marqueeText}
            </span>
            <span className="about-marquee-content text-[#6b6b6b] text-sm md:text-base tracking-wide" aria-hidden="true">
              {marqueeText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
