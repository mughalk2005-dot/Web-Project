import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Menu, X, MoveRight, Thermometer } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    // Initial entrance animation
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      delay: 0.5
    });
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About Me', href: '#about' },
    { name: 'Case Studies', href: '#cases' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/70 backdrop-blur-lg border border-white/20 rounded-3xl px-6 py-3 flex items-center justify-between shadow-lg shadow-slate-200/50">
          
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-emerald-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Thermometer className="text-white w-5 h-5" />
            </div>
            <span className="font-black text-xl tracking-tighter text-slate-900">
              PHYSIO<span className="text-emerald-600 font-medium">FLOW</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-2xl font-bold text-sm hover:bg-emerald-600 transition-all hover:shadow-lg hover:shadow-emerald-200 active:scale-95">
              Contact Now
              <MoveRight size={16} />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`
        absolute top-24 left-6 right-6 bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 transition-all duration-300 origin-top
        ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}
        md:hidden
      `}>
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-black text-slate-900 hover:text-emerald-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <hr className="border-slate-100" />
          <button className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-100">
            Book Appointment
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;