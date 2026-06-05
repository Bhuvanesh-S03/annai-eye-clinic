"use client";

import { Eye, Stethoscope, Baby, Activity, Glasses, ShieldAlert, Sparkles, Droplet, Heart, ClipboardList, CalendarDays } from "lucide-react";
import Link from "next/link";
import styles from "./Services.module.css";

const services = [
  {
    id: "comprehensive-exam",
    title: "Comprehensive Eye Examination",
    description: "Precise diagnostic assessments for overall visual health and early detection of eye conditions.",
    icon: ClipboardList,
  },
  {
    id: "cataract-evaluation",
    title: "Cataract Evaluation",
    description: "Detailed lens examinations to evaluate clouding, opacity, and vision impairment levels.",
    icon: ShieldAlert,
  },
  {
    id: "cataract-consultation",
    title: "Cataract Surgery Consultation",
    description: "Expert guidance on modern, micro-incision stitch-free surgical procedures and premium lens options.",
    icon: Stethoscope,
  },
  {
    id: "glaucoma-screening",
    title: "Glaucoma Screening",
    description: "Intraocular pressure checks and optic nerve imaging to catch glaucoma early and prevent vision loss.",
    icon: Activity,
  },
  {
    id: "diabetic-checkup",
    title: "Diabetic Eye Check-up",
    description: "Thorough dilated retinal examinations to detect and manage signs of diabetic retinopathy.",
    icon: Eye,
  },
  {
    id: "vision-testing",
    title: "Vision Testing",
    description: "Advanced computerized refraction testing to evaluate visual clarity at all distances.",
    icon: Eye,
  },
  {
    id: "spectacle-prescription",
    title: "Spectacle Prescription",
    description: "Accurate diagnosis of refractive errors to prescribe optimal lenses for glasses or contact lenses.",
    icon: Glasses,
  },
  {
    id: "infection-treatment",
    title: "Eye Infection Treatment",
    description: "Prompt medical care and treatment for conjunctivitis, allergies, and painful inflammatory conditions.",
    icon: Sparkles,
  },
  {
    id: "dry-eye",
    title: "Dry Eye Treatment",
    description: "Therapeutic plans to stimulate natural tear production and relieve chronic dryness or irritation.",
    icon: Droplet,
  },
  {
    id: "senior-citizen",
    title: "Senior Citizen Eye Care",
    description: "Tailored screening and therapy plans focused on age-related macular degeneration and presbyopia.",
    icon: Heart,
  },
  {
    id: "pediatric-care",
    title: "Pediatric Eye Care",
    description: "Gentle, specialized vision assessments for kids to address lazy eye, squinting, or alignment issues.",
    icon: Baby,
  },
  {
    id: "routine-checkup",
    title: "Routine Eye Health Check-ups",
    description: "Periodic preventative check-ups for individuals of all ages to maintain lifetime clear vision.",
    icon: CalendarDays,
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={`${styles.header} animate-fade-up`}>
          <span className={styles.label}>Our Expertise</span>
          <h2 className={styles.title}>Comprehensive Eye Care Services</h2>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id} 
                className={`${styles.serviceItem} animate-fade-up`} 
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <div className={styles.iconWrapper}>
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
                <Link href={`#${service.id}`} className={styles.learnMore}>
                  Learn more &rarr;
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
