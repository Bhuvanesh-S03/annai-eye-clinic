"use client";

import { Clock, MapPin, Phone } from "lucide-react";

export default function AppointmentSection() {
  return (
    <section className="relative bg-[#f7fbfb] py-24" id="appointment">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_90px_rgba(16,42,67,0.12)]">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center bg-[#0b1f33] p-8 text-white sm:p-12 lg:p-16">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em] text-teal-300">Ready for clarity?</p>
              <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                Your vision journey <br />
                <span className="text-teal-200">begins here.</span>
              </h2>
              <p className="mb-10 max-w-md text-[15px] leading-8 text-slate-300">
                Book your consultation today and experience the warmth and precision of elite eye care in Puducherry.
              </p>

              <div className="space-y-7">
                <div className="flex items-start gap-5">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                    <MapPin className="h-5 w-5 text-teal-200" />
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold">Visit Us</h4>
                    <p className="text-sm leading-7 text-slate-300">Shop No. 39, Villianur Main Road,<br />Near Indira Gandhi Statue, Ellaipillaichavadi, Natesan Nagar,<br />Puducherry - 605005</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                    <Phone className="h-5 w-5 text-teal-200" />
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold">Call Us Directly</h4>
                    <p className="text-sm leading-7 text-slate-300">+91 94879 31539</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                    <Clock className="h-5 w-5 text-teal-200" />
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold">Clinic Hours</h4>
                    <p className="text-sm leading-7 text-slate-300">Call to confirm appointment timings.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-col justify-center bg-white p-8 sm:p-12 lg:p-16">
              <h3 className="mb-8 text-2xl font-bold tracking-tight text-[#0b1f33]">Request a Consultation</h3>

              <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-clinic-text-muted">Full Name</label>
                    <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f7fbfb] px-4 py-3.5 text-sm text-[#0b1f33] transition-all focus:border-accent-primary" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-clinic-text-muted">Phone Number</label>
                    <input type="tel" className="w-full rounded-xl border border-slate-200 bg-[#f7fbfb] px-4 py-3.5 text-sm text-[#0b1f33] transition-all focus:border-accent-primary" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-clinic-text-muted">Reason for visit</label>
                  <select className="w-full appearance-none rounded-xl border border-slate-200 bg-[#f7fbfb] px-4 py-3.5 text-sm text-[#0b1f33] transition-all focus:border-accent-primary">
                    <option>Comprehensive Eye Examination</option>
                    <option>Cataract Surgery Consultation</option>
                    <option>Glaucoma Screening</option>
                    <option>Diabetic Eye Check-up</option>
                    <option>Vision Testing & Spectacle Prescription</option>
                    <option>Pediatric Eye Care</option>
                    <option>Other Service</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-clinic-text-muted">Message (Optional)</label>
                  <textarea rows={3} className="w-full resize-none rounded-xl border border-slate-200 bg-[#f7fbfb] px-4 py-3.5 text-sm text-[#0b1f33] transition-all focus:border-accent-primary" placeholder="Describe your symptoms or concerns..." />
                </div>

                <button type="button" className="mt-4 w-full rounded-xl bg-accent-primary py-4 text-[15px] font-bold text-white shadow-lg shadow-teal-900/15 transition-all hover:-translate-y-0.5 hover:bg-[#066b75]">
                  Send Request
                </button>
                <p className="mt-4 text-center text-[11px] font-medium text-clinic-text-muted">We will call you shortly to confirm your appointment time.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
