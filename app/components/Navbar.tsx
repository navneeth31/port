'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

const NAV_HEIGHT = 64;

const navItems = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > NAV_HEIGHT);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    const y =
      target.getBoundingClientRect().top +
      window.scrollY -
      NAV_HEIGHT;

    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        isScrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center px-6"
        aria-label="Main navigation"
      >
        {/* Left: Logo */}
        <div className="flex flex-1 items-center">
          <button
            onClick={() => scrollToSection('#')}
            aria-label="Go to top"
            className="flex items-center focus:outline-none focus:ring-2 focus:ring-white/40"
          >
            <Image
              src="/logo.png"
              alt="Navneeth Kumar logo"
              width={36}
              height={36}
              className="blocks"
              priority
            />
          </button>
        </div>

        {/* Center: Nav Links */}
        <ul className="hidden md:flex flex-1 items-center justify-center gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium tracking-wide text-white/80 hover:text-white transition-colors focus:outline-none cursor-pointer"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Right: Spacer / future CTA */}
        <div className="flex flex-1 justify-end md:hidden text-sm text-gray-400">
          Menu
        </div>
      </nav>
    </motion.header>
  );
}
