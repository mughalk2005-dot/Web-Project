import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Services from './components/Services'; 
import Testimonials from './components/Testimonial';
import AppointmentBooking from './components/AppointmentBooking';
import Footer from './components/Footer';
import { X } from 'lucide-react';

const App = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Toggle modal and handle body scroll lock
  const toggleBooking = () => {
    setIsBookingOpen(!isBookingOpen);
  };

  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isBookingOpen]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* 1. HERO & NAVIGATION */}
      {/* We pass toggleBooking to Hero so the "Book Now" buttons work */}
      <Hero onBookClick={toggleBooking} />

      <section id='services'>
        <Services />
      </section>

      {/* 2. MAIN CONTENT SECTIONS */}
      <section id="experience">
        <Experience />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="contact">
        <Footer />
      </section>

      {/* 3. APPOINTMENT MODAL OVERLAY */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop Blur */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
            onClick={toggleBooking}
          />
          
          {/* Modal Box */}
          <div className="relative w-full max-w-6xl h-full max-h-[90vh] overflow-y-auto bg-[#080808] rounded-[2.5rem] md:rounded-[4rem] border border-white/10 shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
            
            {/* Close Button */}
            <button 
              onClick={toggleBooking}
              className="absolute top-6 right-6 md:top-10 md:right-10 z-[210] p-4 bg-white/5 hover:bg-emerald-500 text-white rounded-full transition-all border border-white/10 group"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Step-by-Step Booking Form */}
            <AppointmentBooking isModal={true} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;