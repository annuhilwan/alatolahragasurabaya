'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-white via-purple-50 to-blue-50 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Alat Olahraga Surabaya</h1>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">Home</Link>
          <Link href="/products" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">Galeri</Link>
          <Link href="/about" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">Tentang Kami</Link>
          <a href="https://wa.me/628113402009" target="_blank">
            <Button className="flex gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-md hover:shadow-lg transition-all">
              <ShoppingCart className="w-4 h-4" /> WhatsApp
            </Button>
          </a>
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-md hover:bg-purple-100 transition-colors"
          >
            {open ? <X className="w-5 h-5 text-purple-600" /> : <Menu className="w-5 h-5 text-purple-600" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-gradient-to-b from-purple-50 to-blue-50 border-t border-purple-200">
          <div className="px-6 py-4 space-y-3">
            <Link href="/" className="block text-gray-700 hover:text-purple-600 font-medium">Home</Link>
            <Link href="/products" className="block text-gray-700 hover:text-purple-600 font-medium">Galeri</Link>
            <Link href="/about" className="block text-gray-700 hover:text-purple-600 font-medium">Tentang Kami</Link>
            <a href="https://wa.me/628113402009" target="_blank" className="block">
              <Button className="w-full justify-center bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">WhatsApp</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
