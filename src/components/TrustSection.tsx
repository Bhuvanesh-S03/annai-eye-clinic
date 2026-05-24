"use client";

import { CheckCircle2 } from "lucide-react";
import styles from "./TrustSection.module.css";

const trustPoints = [
  "Experienced ophthalmologist",
  "Transparent consultations",
  "Modern diagnostic equipment",
  "Affordable treatment",
  "Personal follow-up care"
];

export default function TrustSection() {
  return (
    <section id="trust" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.leftColumn} animate-fade-up`}>
          <h2 className={styles.title}>Why families trust us</h2>
          <p className={styles.description}>
            We believe that eye care is deeply personal. Our approach is rooted in empathy, taking the time to listen, explain diagnoses clearly, and provide treatments that feel comfortable and safe. When you visit us, you are not just a patient; you are family.
          </p>
        </div>
        
        <div className={`${styles.rightColumn} animate-fade-up`} style={{ animationDelay: "0.2s" }}>
          {trustPoints.map((point, index) => (
            <div key={index} className={styles.trustPoint}>
              <CheckCircle2 size={24} className={styles.pointIcon} />
              <span className={styles.pointText}>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
