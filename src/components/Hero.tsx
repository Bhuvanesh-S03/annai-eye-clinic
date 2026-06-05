"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

const trustIndicators = [
  "29+ Years Experience",
  "5000+ Patients",
  "Modern Diagnostics",
  "Personalized Care"
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.content} animate-fade-up`}>
          <div className={styles.trustLabel}>
            Natesan Nagar, Puducherry
          </div>
          
          <h1 className={styles.title}>
            Clearer vision.
            Compassionate care.
          </h1>
          
          <p className={styles.description}>
            Advanced diagnostics, cataract treatment, diabetic eye care, and family eye consultations delivered with precision, warmth, and an unwavering commitment to your health.
          </p>

          <div className={styles.actions}>
            <Link href="#appointment" className={styles.primaryButton}>
              Book Consultation <ArrowRight size={18} />
            </Link>
            <a href="tel:+919487931539" className={styles.secondaryButton}>
              +91 94879 31539
            </a>
          </div>

          <div className={styles.trustIndicators}>
            {trustIndicators.map((indicator, index) => (
              <div key={index} className={styles.trustItem}>
                {indicator}
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.imageWrapper} animate-fade-up`} style={{ animationDelay: "0.2s" }}>
          <Image
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop"
            alt="Doctor interacting with a patient in a modern eye clinic"
            fill
            priority
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
