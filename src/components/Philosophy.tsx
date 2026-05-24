"use client";

import { motion } from "framer-motion";
import { HeartHandshake, ShieldCheck } from "lucide-react";

export default function Philosophy() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0f4c5c] text-white">
      {/* Soft warm overlays to cut the darkness */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=20')] bg-cover bg-center opacity-10 mix-blend-overlay" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#e3d5ca]/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center max-w-7xl">
        {/* Left text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-8"
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full w-max font-sans shadow-sm border border-white/20">
            <HeartHandshake className="w-4 h-4 text-[#e3d5ca]" />
            <span className="text-sm tracking-widest uppercase font-semibold text-[#e3d5ca]">Our Philosophy</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight">
            Advanced technology <br />
            <span className="italic font-light text-[#e3d5ca]">means nothing without trust.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-white/80 font-sans font-light leading-relaxed">
            While we invest heavily in advanced ophthalmic technology, our true strength lies in how we treat our patients. At Annai Eye Care Clinic, every diagnosis is delivered with empathy, and every treatment is performed with a gentle touch.
          </p>

          <div className="flex items-center gap-6 pt-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#e3d5ca]">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Dr. S. Suganthi Prabakar" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div>
              <p className="font-serif text-xl font-medium">Dr. S. Suganthi Prabakar</p>
              <p className="font-sans text-sm text-[#e3d5ca]">Chief Ophthalmologist</p>
            </div>
          </div>
        </motion.div>

        {/* Right Editorial Image Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-[500px] md:h-[600px] w-full"
        >
          {/* Main Large Image */}
          <div className="absolute right-0 top-0 w-4/5 h-4/5 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Caring hospital environment" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Overlapping Smaller Image */}
          <div className="absolute left-0 bottom-0 w-2/3 h-2/3 rounded-[2rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.4)] border-8 border-[#0f4c5c]">
            <img 
              src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Doctor holding patient's hand" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute bottom-12 -left-6 bg-white text-stone-800 p-4 rounded-2xl shadow-xl flex items-center gap-3 font-sans">
            <ShieldCheck className="text-emerald-600 w-6 h-6" />
            <div className="pr-2">
              <p className="text-sm font-bold">Safe & Comfortable</p>
              <p className="text-xs text-stone-500 font-medium">For patients of all ages</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
