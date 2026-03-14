import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity, HeartPulse, Dumbbell, MoveUpRight, Bone, Zap,
  Calendar, Phone, Stethoscope, Waves
} from 'lucide-react';

// Custom Official WhatsApp SVG Component
const WhatsAppIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.391.079 11.99c0 2.108.552 4.165 1.597 6.004L0 24l6.145-1.612a11.83 11.83 0 005.904 1.576h.005c6.605 0 11.967-5.392 11.97-11.991a11.856 11.856 0 00-3.506-8.475z" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ onBookClick }) => {
  const heroRef = useRef(null);
  const dockRef = useRef(null);
  const whatsappFabRef = useRef(null);
  const iconsRef = useRef([]);
  const overlaysRef = useRef([]);

  const whatsappNumber = "+923046998474";
  const whatsappMsg = encodeURIComponent("Hello Dr. Sajida, I'd like to inquire about a physiotherapy session.");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.from(".animate-in", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Sleek Dock Entrance
      gsap.fromTo(dockRef.current,
        { y: 100, opacity: 0, x: "-50%" },
        {
          y: 0,
          opacity: 1,
          x: "-50%",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            toggleActions: "play none none reverse"
          }
        }
      );

      // WhatsApp FAB Entrance
      gsap.fromTo(whatsappFabRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, delay: 1, ease: "back.out(2)" }
      );

      // Float animations for decorative icons
      iconsRef.current.forEach((icon, i) => {
        gsap.to(icon, {
          y: -20,
          duration: 2.5 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const navLinks = ["Services", "About", "Reviews", "Contact"];

  return (
    <div ref={heroRef} className="relative bg-[#FDFDFD]">

      {/* 1. STICKY NAVIGATION BAR */}
      <div className="sticky top-0 z-[100] w-full flex justify-center pt-6 pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-1 bg-white/70 backdrop-blur-xl border border-white/40 p-1.5 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="px-5 py-2 text-sm font-bold text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
              {link}
            </a>
          ))}
        </nav>
      </div>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden p-6 -mt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100 rounded-full blur-[90px] opacity-60" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100 rounded-full blur-[90px] opacity-60" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div className="text-center lg:text-left">
              <div className="animate-in inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6">
                <Zap size={14} className="fill-emerald-700" /> Specialist Clinic
              </div>

              <h1 className="animate-in text-5xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-6">
                Motion is <br />
                <span className="text-emerald-600">Medicine.</span>
              </h1>

              <p className="animate-in text-lg text-slate-500 max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed">
                Expert sports physiotherapy centered on orthopedic health and high-performance recovery.
              </p>

              <div className="animate-in flex flex-wrap justify-center lg:justify-start gap-4">
                <button
                  onClick={onBookClick}
                  className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200"
                >
                  Quick Consult <MoveUpRight size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end py-10">
              {/* Satellite Icon 1: Activity (Top Right) */}
              <div ref={el => iconsRef.current[0] = el} className="absolute -top-6 right-12 z-40 p-4 bg-white shadow-2xl rounded-2xl text-emerald-500 border border-slate-50">
                <Activity size={28} />
              </div>

              {/* Satellite Icon 2: Heart (Bottom Left) */}
              <div ref={el => iconsRef.current[1] = el} className="absolute bottom-12 -left-8 z-40 p-4 bg-white shadow-2xl rounded-2xl text-blue-500 border border-slate-50">
                <HeartPulse size={28} />
              </div>

              {/* Satellite Icon 3: Hijama/Cupping (Top Left) */}
              <div ref={el => iconsRef.current[2] = el} className="absolute top-10 -left-12 z-40 p-3 bg-white shadow-xl rounded-2xl text-rose-500 border border-slate-50">
                <Stethoscope size={24} />
              </div>

              {/* Satellite Icon 4: Bone/Orthopedic (Center Right) */}
              <div ref={el => iconsRef.current[3] = el} className="absolute top-1/2 -right-10 z-40 p-3 bg-white shadow-xl rounded-2xl text-amber-500 border border-slate-50">
                <Bone size={24} />
              </div>

              {/* Satellite Icon 5: Recovery/Waves (Bottom Right) */}
              <div ref={el => iconsRef.current[4] = el} className="absolute -bottom-4 right-20 z-40 p-3 bg-white shadow-xl rounded-2xl text-cyan-500 border border-slate-50">
                <Waves size={24} />
              </div>

              {/* Main Image */}
              <div className="relative w-full max-w-[360px] aspect-[3/4] z-10">
                <div className="absolute inset-0 bg-emerald-100 rounded-[2.5rem] rotate-6 -z-10" />
                <div className="h-full w-full bg-white rounded-[2.5rem] overflow-hidden border-[8px] border-white shadow-2xl relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 via-transparent to-transparent z-20 transition-opacity duration-500 group-hover:opacity-80" />
                  <img src="photo6.png" alt="Dr. Sajida Fajar" className="w-full h-full object-cover z-10 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md rounded-2xl z-30 shadow-sm border border-white/50">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-100 rounded-lg"><Dumbbell size={18} className="text-emerald-600" /></div>
                      <div>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter leading-none mb-1 text-left">Sports Specialist</p>
                        <h4 className="text-xs font-black text-slate-800 tracking-tight text-left">Dr. Sajida Fajar, PT</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLEEK FLOATING APPOINTMENT DOCK */}
      <div
        ref={dockRef}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] w-[95%] max-w-xl group"
      >
        <div className="bg-slate-900/90 backdrop-blur-2xl p-2 pl-6 rounded-[2rem] flex items-center justify-between border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 hover:border-emerald-500/50">

          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500 rounded-full blur-md opacity-20 animate-pulse" />
              <div className="relative w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Phone size={18} />
              </div>
            </div>
            <div className="text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-tight">Expert Care</p>
              <p className="text-sm font-black text-white tracking-tight">+92 304 6998474</p>
            </div>
          </div>

          <button
            onClick={onBookClick}
            className="relative overflow-hidden px-8 py-4 bg-emerald-600 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-emerald-500 transition-all active:scale-95 shadow-lg shadow-emerald-900/20"
          >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />

            <Calendar size={18} className="relative z-10" />
            <span className="relative z-10">Book Session</span>
          </button>
        </div>
      </div>

      {/* 3. SEPARATE WHATSAPP FAB (RIGHT SIDE) */}
      {/* 3. OFFICIAL WHATSAPP FAB */}
      <div
        ref={whatsappFabRef}
        className="fixed bottom-8 right-6 md:right-10 z-[120] flex flex-col items-end gap-3"
      >
        <div className="bg-slate-900 text-white px-4 py-2 rounded-2xl shadow-2xl mb-1 hidden md:flex items-center gap-2 border border-white/10">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <p className="text-[10px] font-bold uppercase tracking-widest">Chat with Specialist</p>
        </div>
        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group block"
        >
          {/* Official Green Glow */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 group-hover:opacity-40" />

          <div className="relative w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-[0_15px_30px_rgba(37,211,102,0.4)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[10deg]">
            <WhatsAppIcon className="w-9 h-9" />
          </div>
        </a>
      </div>

      {/* Adding the shimmer animation keyframes globally */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
};

export default Hero;