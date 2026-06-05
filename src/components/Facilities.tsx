"use client";

import { motion } from "framer-motion";
import { Microscope, Activity, Scan, HeartPulse } from "lucide-react";

const facilities = [
  {
    title: "Advanced OCT Imaging",
    desc: "We use high-end OCT machines to scan your retina precisely, helping us catch issues like glaucoma very early.",
    icon: <Scan className="h-7 w-7 text-accent-primary" />
  },
  {
    title: "Computerised Eye Testing",
    desc: "Get 100% accurate glasses prescriptions using our latest auto-refractometry machines.",
    icon: <Activity className="h-7 w-7 text-accent-primary" />
  },
  {
    title: "Painless Cataract Surgery",
    desc: "Experience quick, stitch-less cataract removal using our modern Phacoemulsification technology.",
    icon: <HeartPulse className="h-7 w-7 text-accent-primary" />
  },
  {
    title: "Digital Slit-Lamp Exams",
    desc: "Thorough microscopic examinations to ensure your entire eye is healthy, inside and out.",
    icon: <Microscope className="h-7 w-7 text-accent-primary" />
  }
];

export default function Facilities() {
  return (
    <section className="bg-white py-24" id="facilities">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-accent-primary">Clinical infrastructure</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#0b1f33] md:text-5xl">
            Hospital-grade diagnostics, close to home.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-clinic-text-muted">
            You do not need to travel far for top-tier eye care. We bring the latest diagnostic and surgical technology right here to Puducherry.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_18px_55px_rgba(16,42,67,0.06)] transition-all hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_70px_rgba(8,127,140,0.13)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 ring-1 ring-teal-100 transition-colors group-hover:bg-teal-100">
                {facility.icon}
              </div>
              <h3 className="mb-3 text-lg font-bold tracking-tight text-[#0b1f33]">{facility.title}</h3>
              <p className="text-sm leading-7 text-clinic-text-muted">
                {facility.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
