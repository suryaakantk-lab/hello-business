import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
    { name: 'Book Now', href: '#booking', highlight: true },
  ];

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 text-[#2D2D2D] border-b border-[#E8E4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#4B5E4A] rounded-full flex items-center justify-center text-white font-bold text-xl">S</div>
            <div className="flex flex-col justify-center translate-y-0.5">
              <span className="font-serif text-[22px] font-semibold tracking-tight text-[#1B261B] leading-none mb-[3px]">Suryaakant Karande</span>
              <span className="text-[9px] text-[#A5A58D] font-bold tracking-[0.2em] uppercase leading-none">Taxation & Accounting</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${
                    link.highlight 
                      ? 'text-[#4B5E4A] border-b-2 border-[#4B5E4A] pb-1' 
                      : 'text-[#6B705C] hover:text-[#4B5E4A]'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-[#6B705C] hover:text-[#4B5E4A] hover:bg-[#E8E4D8] transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white overflow-hidden border-b border-[#E8E4D8]"
          >
            <div className="px-6 py-6 space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block text-[11px] uppercase tracking-widest font-bold ${
                    link.highlight ? 'text-[#4B5E4A]' : 'text-[#6B705C]'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
