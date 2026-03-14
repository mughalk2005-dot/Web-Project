import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  { 
    year: '2017 — 21', 
    role: 'Sports Physical Therapist', 
    location: 'Pakistan Cricket Board (PCB)',
    detail: 'Lead therapist for National Women’s Team during ICC World Cup England & Wales 2017[cite: 58].' 
  },
  { 
    year: '2018 — 21', 
    role: 'Sports Physical Therapist', 
    location: 'Pakistan Football Federation',
    detail: 'Managed international athlete recovery and represented Pakistan at the AFC medical conference in Mongolia[cite: 101, 102].' 
  },
  { 
    year: '2017 — Present', 
    role: 'Sports Physical Therapist', 
    location: 'Pakistan Hockey Federation',
    detail: 'Specialized care for the National team, managing acute contact injuries and concussion[cite: 108, 113].' 
  },
  { 
    year: '2019 — Present', 
    role: 'HOD Physical Therapy', 
    location: 'Lahore Care Hospital',
    detail: 'Heading the Dept. of Physical Therapy, specializing in ICU cardiac rehab and neuromuscular pathologies[cite: 138, 140, 142].' 
  },
];

const Experience = () => {
  const lineRef = useRef(null);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. The Line: Animate scaleY on scroll
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top 30%",
            end: "bottom 70%",
            scrub: 1,
          },
        }
      );

      // 2. The Nodes: Staggered reveal for each experience
      gsap.utils.toArray(".experience-node").forEach((node) => {
        gsap.from(node.querySelectorAll(".reveal-text"), {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-[#050505] text-white px-6 lg:px-24 py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Compact Header Section */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-[10px]">Professional Trajectory</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
               The Clinical <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Journey.</span>
            </h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed border-l border-emerald-500/30 pl-4">
             Dr. Sajida Fajar's international impact spans elite athletics and advanced clinical leadership[cite: 204].
          </p>
        </div>

        {/* The Timeline Container */}
        <div ref={triggerRef} className="relative">
          
          {/* THE PROGRESS LINE: Refined & Centered-ish */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-[1px] bg-white/10 overflow-hidden">
            <div 
              ref={lineRef} 
              className="w-full h-full bg-emerald-500 origin-top" 
            />
          </div>

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <div key={i} className="experience-node relative pl-10 md:pl-20 group">
                
                {/* Node Dot: Minimalist hollow to solid on hover */}
                <div className="absolute left-[-4px] md:left-[12px] top-2 w-2 h-2 rounded-full bg-white/20 z-20 group-hover:bg-emerald-500 group-hover:scale-150 transition-all duration-500 shadow-[0_0_10px_transparent] group-hover:shadow-emerald-500/50" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Date & Location */}
                  <div className="md:col-span-3 reveal-text">
                    <span className="text-emerald-500 font-black text-sm block mb-1">{exp.year}</span>
                    <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{exp.location}</span>
                  </div>

                  {/* Right Column: Role & Details */}
                  <div className="md:col-span-9 max-w-2xl reveal-text">
                    <h3 className="text-2xl md:text-3xl font-black text-white group-hover:translate-x-2 transition-transform duration-500 tracking-tight flex items-center gap-3">
                      {exp.role} <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" size={20} />
                    </h3>
                    <p className="text-slate-400 text-sm md:text-base mt-3 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                      {exp.detail}
                    </p>
                  </div>

                </div>

                {/* Subtle row separator */}
                <div className="absolute bottom-[-32px] left-10 md:left-20 right-0 h-[1px] bg-white/[0.03]" />
              </div>
            ))}
          </div>
        </div>

        {/* Compact Footer Badge */}
        <div className="mt-40 flex flex-wrap items-center justify-between gap-10 p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
           <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                 <GraduationCap size={24} />
              </div>
              <div>
                 <p className="text-white font-bold text-sm">FIFA Int. Diploma in Sports Medicine [cite: 219]</p>
                 <p className="text-slate-500 text-[10px] uppercase tracking-widest">Global Accreditation</p>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                 <p className="text-white font-bold text-sm">MS Sports PT [cite: 172]</p>
                 <p className="text-slate-500 text-[10px] uppercase tracking-widest leading-none">Riphah Int. University</p>
              </div>
              <button className="h-12 px-8 bg-white text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-lg hover:bg-emerald-500 hover:text-white transition-all transform active:scale-95">
                 Contact Specialist
              </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;