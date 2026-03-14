import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ChevronRight, CheckCircle2, User, Activity, Droplets, Waves } from 'lucide-react';

const AppointmentBooking = ({ isModal }) => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    location: 'Lahore Care Hospital',
    date: '',
    time: ''
  });

  const services = [
    { id: 'sports', title: 'Sports Injury Rehab', icon: <Activity size={22} />, detail: 'Elite performance recovery' },
    { id: 'hijama', title: 'Hijama / Cupping', icon: <Droplets size={22} />, detail: 'Detox & systemic recovery' },
    { id: 'msk', title: 'Orthopedic / MSK', icon: <CheckCircle2 size={22} />, detail: 'Joint & structural health' },
    { id: 'neuro', title: 'Neuro Rehab', icon: <Waves size={22} />, detail: 'Stroke & specialized care' }
  ];

  return (
    <div className={`
      ${isModal ? 'p-6 md:p-10' : 'min-h-screen py-32 bg-[#050505] p-6'} 
      flex items-center justify-center w-full 
      overflow-y-auto max-h-full
      custom-scrollbar
    `}>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #050505; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #10b981; border-radius: 10px; }
        @keyframes shimmer { 100% { transform: translateX(100%); } }
      `}} />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start pb-10">
        
        {/* LEFT: Guidance Text */}
        <div className="lg:col-span-5 lg:sticky lg:top-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-500 font-black uppercase tracking-[0.2em] text-[9px]">Live Scheduling</span>
          </div>
          
          <h2 className="text-6xl font-black text-white tracking-tighter leading-[0.85] mb-8">
            Reserve Your <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Recovery.</span>
          </h2>
          
          <div className="space-y-8 hidden lg:block">
            {[
              { num: '01', label: 'Select Specialized Track', active: step === 1, done: step > 1 },
              { num: '02', label: 'Logistics & Timing', active: step === 2, done: step > 2 },
              { num: '03', label: 'Patient Verification', active: step === 3, done: step > 3 }
            ].map((s) => (
              <div key={s.num} className={`flex items-center gap-6 transition-all duration-700 ${s.active ? 'opacity-100 translate-x-4' : 'opacity-20'}`}>
                <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center text-xs font-black transition-all duration-500 ${s.done ? 'bg-emerald-500 border-emerald-500 text-white' : s.active ? 'border-emerald-500 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'border-white/10 text-white'}`}>
                  {s.done ? '✓' : s.num}
                </div>
                <div className="flex flex-col">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${s.active ? 'text-emerald-500' : 'text-slate-500'}`}>Step {s.num}</span>
                    <span className="text-white font-bold text-lg">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Interactive Booking Card */}
        <div className="lg:col-span-7 bg-[#0F0F0F] border border-white/5 rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] backdrop-blur-3xl relative group">
          
          {/* Subtle Decorative Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

          {/* STEP 1: SERVICE SELECTION */}
          {step === 1 && (
            <div className="p-10 md:p-14 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <h3 className="text-white text-3xl font-black mb-1 tracking-tight">Clinical Tracks</h3>
              <p className="text-slate-500 text-sm mb-10 italic">Select the discipline for your consultation.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {services.map((s) => (
                  <button 
                    key={s.id}
                    onClick={() => { setBookingData({...bookingData, service: s.title}); setStep(2); }}
                    className="group relative text-left p-6 rounded-[2rem] border border-white/[0.03] bg-white/[0.01] hover:border-emerald-500/30 hover:bg-emerald-500/[0.02] transition-all duration-500"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center text-emerald-500 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 mb-6">
                      {s.icon}
                    </div>
                    <h4 className="text-white font-black text-lg mb-1">{s.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{s.detail}</p>
                    <ChevronRight className="absolute bottom-6 right-6 text-slate-700 group-hover:text-emerald-500 transition-colors" size={18} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: LOGISTICS */}
          {step === 2 && (
            <div className="p-10 md:p-14 animate-in fade-in slide-in-from-right-8 duration-500">
              <button onClick={() => setStep(1)} className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-8 block hover:text-emerald-500 transition-colors">← Back to Services</button>
              <h3 className="text-white text-3xl font-black mb-10 tracking-tight">Location & Timing</h3>
              
              <div className="space-y-10">
                <div className="grid grid-cols-1 gap-4">
                  {['Lahore Care Hospital', 'Elite Athlete Clinic'].map((loc) => (
                    <div 
                      key={loc}
                      onClick={() => setBookingData({...bookingData, location: loc})}
                      className={`cursor-pointer p-5 rounded-2xl border flex items-center justify-between transition-all duration-500 ${bookingData.location === loc ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/5 bg-white/[0.01]'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${bookingData.location === loc ? 'text-emerald-500' : 'text-slate-600'}`}>
                            <MapPin size={20} />
                        </div>
                        <h4 className="text-white font-bold text-sm tracking-tight">{loc}</h4>
                      </div>
                      {bookingData.location === loc && <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />}
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Available Slots</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {['Mon 10', 'Tue 11', 'Wed 12', 'Thu 13'].map((d) => (
                        <button key={d} className="py-4 rounded-2xl border border-white/5 bg-white/[0.01] text-white text-xs font-black hover:bg-white hover:text-black transition-all">
                        {d}
                        </button>
                    ))}
                    </div>
                </div>

                <button 
                  onClick={() => setStep(3)}
                  className="relative overflow-hidden w-full py-6 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.25em] group/btn"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                  Confirm Selection
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PATIENT INFO */}
          {step === 3 && (
            <div className="p-10 md:p-14 animate-in fade-in zoom-in-95 duration-500">
              <h3 className="text-white text-3xl font-black mb-2 text-center tracking-tight">Identity Verification</h3>
              <p className="text-slate-500 text-sm mb-12 text-center italic">Register your patient profile to finalize.</p>
              
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Full Name</label>
                        <input type="text" className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-5 px-6 text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-800" placeholder="Patient Name" />
                    </div>
                    <div className="space-y-3">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Mobile</label>
                        <input type="tel" className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-5 px-6 text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-800" placeholder="+92 ..." />
                    </div>
                </div>

                <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                    <div className="flex items-center gap-3 text-emerald-500 mb-2">
                        <CheckCircle2 size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Instant Booking Policy</span>
                    </div>
                    <p className="text-slate-500 text-[11px] leading-relaxed">By confirming, you agree to our 24h cancellation protocol. A SMS confirmation will be dispatched shortly.</p>
                </div>

                <button 
                  type="button"
                  className="w-full py-7 bg-emerald-500 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-[0_20px_60px_rgba(16,185,129,0.3)] hover:bg-emerald-400 hover:scale-[1.01] transition-all active:scale-95"
                >
                  Secure Appointment
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AppointmentBooking;