import { Mail } from 'lucide-react';
import { profile } from '../data/content';

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'Instagram', href: '#' },
];

export default function Footer() {
  return (
    <footer className="py-8 border-t border-[#e8e8e8] bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-10 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#6b6b6b]">
          <p className="font-display font-semibold text-[#1a1a1a]">
            {profile.firstName} {profile.lastName}
          </p>
          <p>All rights reserved. {new Date().getFullYear()}</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-[#6b6b6b] hover:text-[#ff8a00] transition-colors">
              <Mail size={18} />
            </a>
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[#6b6b6b] hover:text-[#ff8a00] transition-colors text-xs font-medium uppercase tracking-wider"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
