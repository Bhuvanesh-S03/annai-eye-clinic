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
      <div className={styles.heroBackground}>
        <Image
          src="/hero_background.png"
          alt="Arthur Eye Clinic Hero Background"
          fill
          priority
          className={styles.backgroundImage}
          sizes="100vw"
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={`${styles.content} animate-fade-up`}>
          <div className={styles.trustLabel}>
            Natesan Nagar, Puducherry
          </div>
          
          <h1 className={styles.title}>
            Clearer vision. <br className={styles.breakMobile} />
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
      </div>
    </section>
  );
}
