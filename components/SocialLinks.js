"use client";

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

const socialLinks = [
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:baileyliu41@gmail.com',
    color: 'hover:bg-tea-golden-100 hover:text-tea-golden-700',
  },
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/BaileyLiu41',
    color: 'hover:bg-tea-golden-100 hover:text-tea-golden-700',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/bailey-liu-7b9713326',
    color: 'hover:bg-tea-golden-100 hover:text-tea-golden-700',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://instagram.com/bailey.liu',
    color: 'hover:bg-tea-golden-100 hover:text-tea-golden-700',
  },
];

export default function SocialLinks() {
  return (
    <div className="flex justify-center gap-4 my-8">
      {socialLinks.map((link, index) => (
        <motion.a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`p-4 bg-white rounded-lg shadow-md border-2 border-tea-golden-200 transition-colors ${link.color}`}
          aria-label={link.name}
        >
          <link.icon className="w-6 h-6" />
        </motion.a>
      ))}
    </div>
  );
}
