'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/navneeth31',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/s-navneeth-kumar-4a04452a3/',
      label: 'LinkedIn',
    },
    {
      icon: Twitter,
      href: 'https://x.com/Navneethh31',
      label: 'Twitter/X',
    },
    {
      icon: Mail,
      href: 'mailto:navaneeth3103@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="relative py-12 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:scale-110 transition-all glow-hover"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-400 flex items-center gap-2 justify-center flex-wrap">
              <span>© {currentYear} Navneeth Kumar. All rights reserved.</span>
            </p>
            <p className="text-gray-500 text-sm mt-2 flex items-center gap-1 justify-center">
              Made with <Heart size={14} className="text-red-500 fill-red-500" /> using Next.js & Three.js
            </p>
          </div>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
    </footer>
  );
}
