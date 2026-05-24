"use client";

import { motion } from "framer-motion";
import { ScanLine, CheckCircle2 } from "lucide-react";

export default function AiRetinaScan() {
  return (
    <section className="py-24 relative overflow-hidden bg-white border-y border-slate-50">
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full w-max text-accent-primary font-bold shadow-sm border border-blue-100/50">
            <ScanLine className="w-4 h-4" />
            <span className="text-sm tracking-wide">Next-Gen Diagnostics</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-slate-800 tracking-tight">
            AI-Powered <br />
            <span className="text-gradient">Retina Scanning.</span>
          </h2>
          
          <p className="text-lg text-slate-500 font-medium">
            Our state-of-the-art diagnostic systems utilize advanced artificial intelligence to detect micro-anomalies in your retina years before they affect your vision.
          </p>

          <ul className="space-y-4 pt-4">
            {[
              "Sub-micron precision imaging",
              "Early diabetic retinopathy detection",
              "Glaucoma progression tracking",
              "Instant AI-assisted reports"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                <div className="bg-emerald-50 p-1 rounded-full">
                  <CheckCircle2 className="w-5 h-5 text-accent-secondary flex-shrink-0" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right UI Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[500px] w-full rounded-full border-[12px] border-white bg-white flex items-center justify-center p-4 shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
        >
          {/* Animated scanning line */}
          <motion.div 
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-1 bg-accent-primary shadow-[0_0_20px_rgba(59,130,246,0.6)] z-20"
          />

          {/* Retina Background */}
          <div className="w-full h-full rounded-full border-[15px] border-blue-50 relative overflow-hidden bg-[radial-gradient(circle_at_center,_#ffcccc_0%,_#ff8080_100%)] shadow-inner">
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj48cGF0aCBkPSJNMTAwIDEwMCBRIDE1MCA1MCAyMDAgMTAwIFQgMzAwIDEwMCIgc3Ryb2tlPSJkYXJrcmVkIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjUiLz48L3N2Zz4=')] bg-cover" />
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[200px] h-[200px] border border-white/40 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                <div className="w-full h-[1px] bg-white/40" />
                <div className="h-full w-[1px] bg-white/40 absolute" />
              </div>
            </div>
            
            <div className="absolute top-1/4 left-1/4 bg-white/95 text-[10px] font-bold text-accent-primary px-3 py-1.5 rounded-lg shadow-md border border-blue-100">
              MACULA: OPTIMAL
            </div>
            <div className="absolute bottom-1/3 right-1/4 bg-white/95 text-[10px] font-bold text-accent-secondary px-3 py-1.5 rounded-lg shadow-md border border-emerald-100">
              NERVE: HEALTHY
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
