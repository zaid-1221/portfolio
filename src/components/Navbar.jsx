import { useState, useEffect } from 'react';
import { Home } from 'lucide-react';
import { profile } from '../data/content';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact me' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(92%,720px)] transition-all duration-300 ${
        scrolled ? 'top-3' : 'top-5'
      }`}
    >
      <nav className="flex items-center justify-between gap-2 px-5 py-3 rounded-full bg-[#1a1a1a] shadow-lg shadow-black/10">
        <a href="#home" className="text-white/90 hover:text-[#ff8a00] transition-colors shrink-0" aria-label="Home">
          <Home size={18} />
        </a>

        <div className="hidden md:flex items-center gap-5 text-sm">
          {links.slice(1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-[#ff8a00] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="md:hidden text-xs text-white/80 hover:text-[#ff8a00] transition-colors whitespace-nowrap"
        >
          Contact
        </a>

        <span className="hidden lg:block text-xs text-white/40 whitespace-nowrap">
          {profile.firstName} {profile.lastName} ©
        </span>
      </nav>
    </header>
  );
}
