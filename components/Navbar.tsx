import React, { useState } from 'react';
import { Menu, X, Flower } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Beranda', href: '#' },
    { name: 'Profil', href: '#' },
    { name: 'Program', href: '#' },
    { name: 'PPDB', href: '#' },
  ];

  return (
    <nav className="w-full bg-white/90 backdrop-blur-sm sticky top-0 z-50 py-4 px-6 md:px-12 lg:px-24 shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Flower size={20} fill="currentColor" />
          </div>
          <span className="font-heading font-extrabold text-2xl tracking-tighter text-slate-800">Al-Kautsar</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 bg-gray-100/50 px-8 py-2 rounded-full border border-gray-100">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors ${link.name === 'Beranda' ? 'text-slate-900 bg-white shadow-sm px-4 py-1 rounded-full' : 'text-slate-500 hover:text-primary'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-primary">Masuk Siswa</button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-darkPurple transition-all shadow-lg shadow-primary/30">
            Hubungi Kami
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-slate-700" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col gap-4 border-t">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-slate-600 font-medium py-2 block">
              {link.name}
            </a>
          ))}
          <div className="h-px bg-gray-100 my-1" />
          <button className="text-left font-medium text-slate-600 py-2">Masuk Siswa</button>
          <button className="bg-primary text-white px-6 py-3 rounded-full text-sm font-medium w-full">
            Hubungi Kami
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;