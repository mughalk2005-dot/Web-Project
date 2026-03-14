import React from 'react';
import { ArrowUpRight, Baby, UserRound, Activity, BrainCircuit, Droplets, ChevronRight } from "lucide-react";

const services = [
  {
    title: "Orthopedic Care",
    tag: "Musculoskeletal",
    description: "Advanced biomechanical analysis to treat joint pain and structural injuries through evidence-based manual therapy.",
    icon: <Activity className="w-6 h-6" />,
    img: "p7.jpg",
    accent: "bg-emerald-500",
    border: "hover:border-emerald-500/50"
  },
  {
    title: "Hijama Therapy",
    tag: "Detox & Recovery",
    description: "Traditional clinical cupping protocols designed for systemic detoxification and chronic pain management.",
    icon: <Droplets className="w-6 h-6" />,
    img: "p8.jpg",
    accent: "bg-rose-500",
    border: "hover:border-rose-500/50"
  },
  {
    title: "Pediatric Rehab",
    tag: "Child Development",
    description: "Specialized pediatric protocols focusing on motor skill milestones through engaging, play-based clinical therapy.",
    icon: <Baby className="w-6 h-6" />,
    img: "p9.jpg",
    accent: "bg-blue-500",
    border: "hover:border-blue-500/50"
  },
  {
    title: "Neuro Recovery",
    tag: "Neural Plasticity",
    description: "Comprehensive rehabilitation for stroke and neurological conditions utilizing the latest neuro-plasticity research.",
    icon: <BrainCircuit className="w-6 h-6" />,
    img: "p10.jpg",
    accent: "bg-purple-500",
    border: "hover:border-purple-500/50"
  }
];

export default function Services() {
  return (
    <section className="bg-[#050505] py-32 px-6 scroll-smooth">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-emerald-500" />
              <span className="text-emerald-500 font-black tracking-[0.4em] uppercase text-[10px]">Clinical Expertise</span>
            </div>
            <h2 className="text-white text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
              Specialized <br /> 
              <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>Recovery Tracks.</span>
            </h2>
          </div>
          <p className="text-slate-400 text-lg max-w-xs border-l border-white/10 pl-6">
            Scientifically backed physiotherapy protocols tailored to your unique anatomy.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 md:p-12 overflow-hidden transition-all duration-700 ease-out ${service.border} hover:-translate-y-2`}
            >
              {/* Subtle Background Image on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000 ease-out pointer-events-none">
                <img src={service.img} alt="" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1500 ease-out" />
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className={`w-14 h-14 rounded-2xl ${service.accent} flex items-center justify-center text-white shadow-lg transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6`}>
                    {service.icon}
                  </div>
                  <span className="text-white/5 text-6xl font-black select-none transition-opacity duration-700">0{index + 1}</span>
                </div>

                <div className="space-y-4">
                  <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-500">
                    {service.tag}
                  </span>
                  <h3 className="text-white text-3xl font-bold tracking-tight transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-sm group-hover:text-slate-300 transition-colors duration-700">
                    {service.description}
                  </p>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                  <button className="text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:text-emerald-400 transition-all duration-500 ease-out">
                    View Protocol <ChevronRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
                  </button>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-500 ease-out">
                    <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-20 p-12 rounded-[3rem] bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-8 transition-all duration-700">
            <h3 className="text-white text-2xl md:text-3xl font-bold text-center md:text-left transition-colors duration-500">Not sure which track is right for you?</h3>
            <button className="px-10 py-5 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-500 hover:scale-105 transition-all duration-500 ease-out shadow-xl shadow-emerald-900/20 hover:shadow-2xl hover:shadow-emerald-900/40">
                Free Consultation
            </button>
        </div>
      </div>
    </section>
  );
}