"use client";

import { Menu } from 'lucide-react';

export default function Navbar({ onMenuClick }) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-40 border-b-2 border-tea-golden-200">
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-tea-golden-100 rounded-lg transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6 text-tea-golden-700" />
        </button>

        <h1 className="absolute left-1/2 transform -translate-x-1/2 text-2xl font-semibold text-dark-grey">
          Bailey Liu
        </h1>
      </div>
    </nav>
  );
}
