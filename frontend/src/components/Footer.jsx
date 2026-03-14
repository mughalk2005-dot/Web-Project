import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, ArrowUpRight, HeartPulse } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-24 pb-12 px-6 lg:px-24 border-t border-white/5">
      
      {/* SECTION 1: CONTACT CARD */}
      <div className="max-w-6xl mx-auto mb-32">
        <div className="relative group overflow-hidden rounded-[3rem] bg-gradient-to-br from-emerald-500 to-emerald-800 p-[1px]">
          <div className="bg-[#0a0a0a] rounded-[3rem] p-10 md:p-20 flex flex-col lg:flex-row justify-between items-center gap-12">
            
            <div className="max-w-lg text-center lg:text-left">
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-8">
                Ready to <br /> <span className="text-emerald-500">Recover?</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-10">
                Whether you're an elite athlete or seeking clinical rehabilitation, let’s design your personalized movement protocol today.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                <a href="mailto:sajida.fajar20@gmail.com" className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all">
                  EMAIL ME <ArrowUpRight size={16} />
                </a>
                <div className="flex items-center gap-4 text-white font-bold">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                    <Phone size={18} className="text-emerald-500" />
                  </div>
                  <span className="text-sm">+92 304 6998474</span>
                </div>
              </div>
            </div>

            {/* Quick Contact Form Mini */}
            <div className="w-full lg:w-96 bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10">
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors" />
                <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors" />
                <textarea placeholder="Injury / Consultation Detail" rows="3" className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
                <button className="w-full py-4 bg-emerald-500 text-white font-black rounded-xl text-xs uppercase tracking-widest mt-4 hover:bg-emerald-400 transition-colors">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: FOOTER LINKS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        
        {/* Brand Info */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <HeartPulse className="text-emerald-500" size={32} />
            <span className="text-white font-black text-xl tracking-tighter uppercase">Dr. Sajida.</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            Specialized Sports Physical Therapist with international experience across the PCB, PFF, and PHF.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:border-emerald-500 hover:text-emerald-500 transition-all"><Linkedin size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:border-emerald-500 hover:text-emerald-500 transition-all"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:border-emerald-500 hover:text-emerald-500 transition-all"><Twitter size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-[10px] tracking-[0.3em]">Navigation</h4>
          <ul className="space-y-4 text-slate-500 text-sm font-medium">
            <li className="hover:text-emerald-500 cursor-pointer transition-colors">Clinical Services</li>
            <li className="hover:text-emerald-500 cursor-pointer transition-colors">Sports Performance</li>
            <li className="hover:text-emerald-500 cursor-pointer transition-colors">Patient Stories</li>
            <li className="hover:text-emerald-500 cursor-pointer transition-colors">Medical Blog</li>
          </ul>
        </div>

        {/* Credentials */}
        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-[10px] tracking-[0.3em]">Accreditations</h4>
          <ul className="space-y-4 text-slate-500 text-sm font-medium">
            <li>FIFA Diploma in Sports Medicine</li>
            <li>Certified Mulligan Practitioner</li>
            <li>MS Sports PT (Riphah)</li>
            <li>DPT (UHS Lahore)</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-8 uppercase text-[10px] tracking-[0.3em]">Location</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li className="flex gap-3 items-start">
              <MapPin size={16} className="text-emerald-500 shrink-0" />
              <span>Lahore Care Hospital, <br /> Lahore, Pakistan</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={16} className="text-emerald-500 shrink-0" />
              <span>sajida.fajar20@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* SECTION 3: COPYRIGHT */}
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">
          © 2024 Dr. Sajida Fajar. All Rights Reserved.
        </p>
        <div className="flex gap-8 text-slate-600 text-[10px] font-bold uppercase tracking-widest">
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;