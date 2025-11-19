"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-lg z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-semibold text-dark-grey">Menu</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-dark-grey" />
              </button>
            </div>

            <nav className="flex-1 p-4">
              <Link
                href="/"
                onClick={onClose}
                className={`block px-4 py-3 rounded-lg mb-2 transition-colors ${
                  pathname === '/'
                    ? 'bg-dark-grey text-white'
                    : 'hover:bg-gray-100 text-dark-grey'
                }`}
              >
                Home
              </Link>
              <Link
                href="/projects"
                onClick={onClose}
                className={`block px-4 py-3 rounded-lg mb-2 transition-colors ${
                  pathname === '/projects'
                    ? 'bg-dark-grey text-white'
                    : 'hover:bg-gray-100 text-dark-grey'
                }`}
              >
                Projects
              </Link>
            </nav>

            <div className="p-6 border-t">
              <p className="text-sm text-gray-600">Welcome to my personal space</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
