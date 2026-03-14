import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  { 
    name: 'National Athlete', 
    role: 'PCB (Pakistan Cricket Board)', 
    text: "Dr. Sajida's expertise during the ICC World Cup was instrumental. Her acute injury management kept me on the field during the most critical matches of my career.",
    expertise: "Sports Rehab"
  },
  { 
    name: 'Sports Coordinator', 
    role: 'Pakistan Football Federation', 
    text: "Remarkable clinical precision. She doesn't just treat the injury; she optimizes the entire biomechanical chain for peak performance.",
    expertise: "Biomechanical Optimization"
  },
  { 
    name: 'Clinical Patient', 
    role: 'Lahore Care Hospital', 
    text: "After my surgery, I was told recovery would take months. With Dr. Sajida's neuromuscular approach, I was back to functional movement in weeks.",
    expertise: "Post-Surgical Care"
  }
];

const Testimonials = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(".testimonial-card");
    
    cards.forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: "top 10%",
        pin: true,
        pinSpacing: false,
        endTrigger: containerRef.current,
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          // Creates a subtle "falling back" effect for the previous card
          gsap.set(card, {
            scale: 1 - (progress * 0.1),
            opacity: 1 - (progress * 0.5),
            y: -progress * 50
          });
        }
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={containerRef} className="bg-[#080808] px-6 lg:px-20 py-32 relative">
      
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-32 border-b border-white/10 pb-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
             <span className="text-emerald-500 font-bold uppercase tracking-[0.4em] text-[10px]">Case Studies & Feedback</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
            Proven <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Results.</span>
          </h2>
        </div>
        <div className="hidden md:block text-right">
           <p className="text-slate-500 text-sm font-medium max-w-[200px] leading-relaxed">
             Reviewing the impact of evidence-based rehabilitation on elite performance.
           </p>
        </div>
      </div>

      {/* The Editorial Stack */}
      <div className="max-w-6xl mx-auto">
        {reviews.map((rev, i) => (
          <div 
            key={i} 
            className="testimonial-card sticky top-[10%] w-full h-[70vh] mb-[15vh] rounded-[2.5rem] bg-[#111] border border-white/5 overflow-hidden flex flex-col md:flex-row shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Left Column: The Big Quote */}
            <div className="w-full md:w-2/3 p-10 md:p-20 flex flex-col justify-center relative bg-gradient-to-br from-[#161616] to-transparent">
              <Quote className="text-emerald-500/10 absolute top-12 left-12" size={120} strokeWidth={1} />
              <div className="relative z-10">
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-emerald-500 text-emerald-500" />)}
                </div>
                <p className="text-white text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-8">
                  {rev.text}
                </p>
                <div className="inline-block px-4 py-2 rounded-full border border-emerald-500/30 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                  Focus: {rev.expertise}
                </div>
              </div>
            </div>

            {/* Right Column: Profile Info */}
            <div className="w-full md:w-1/3 bg-[#181818] p-10 md:p-16 flex flex-col justify-between border-l border-white/5">
              <div className="text-white/5 text-[12vw] font-black leading-none select-none">
                0{i + 1}
              </div>
              
              <div>
                <h4 className="text-white text-3xl font-black mb-2 tracking-tight">{rev.name}</h4>
                <p className="text-emerald-500 font-bold text-xs uppercase tracking-widest mb-8">{rev.role}</p>
                
                <button className="flex items-center gap-3 text-white font-bold text-xs group">
                  VIEW FULL CASE STUDY 
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-emerald-500 transition-all">
                    <ArrowUpRight size={14} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modern Compact Footer */}
      <div className="mt-20 flex flex-col items-center">
        <div className="w-[1px] h-20 bg-gradient-to-b from-emerald-500 to-transparent mb-12" />
        <h3 className="text-white text-2xl font-bold mb-8">Begin your recovery protocol.</h3>
        <button className="px-12 py-5 bg-emerald-500 text-white font-black rounded-2xl hover:bg-white hover:text-black transition-all shadow-[0_0_30px_rgba(16,185,129,0.2)] active:scale-95">
           BOOK APPOINTMENT
        </button>
      </div>
    </section>
  );
};

export default Testimonials;