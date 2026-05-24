"use client";

import { Eye, Stethoscope, Droplets, Baby, Activity, Monitor } from "lucide-react";
import Link from "next/link";
import styles from "./Services.module.css";

const services = [
  {
    id: "cataract",
    title: "Cataract Surgery",
    description: "Advanced, minimally invasive cataract removal with premium intraocular lens implantation for clear vision.",
    icon: Eye,
  },
  {
    id: "vision",
    title: "Vision Testing",
    description: "Comprehensive eye examinations using state-of-the-art diagnostic equipment for accurate prescriptions.",
    icon: Stethoscope,
  },
  {
    id: "glaucoma",
    title: "Glaucoma Care",
    description: "Early detection and management of glaucoma to prevent vision loss and preserve optic nerve health.",
    icon: Droplets,
  },
  {
    id: "pediatric",
    title: "Pediatric Eye Care",
    description: "Gentle and specialized vision care for children, addressing early developmental eye conditions.",
    icon: Baby,
  },
  {
    id: "diabetic",
    title: "Diabetic Eye Screening",
    description: "Crucial retinal evaluations for diabetic patients to prevent and manage diabetic retinopathy.",
    icon: Activity,
  },
  {
    id: "computer-vision",
    title: "Computer Vision Syndrome",
    description: "Targeted treatments for digital eye strain, dry eyes, and fatigue caused by prolonged screen time.",
    icon: Monitor,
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
