"use client";

import Image from "next/image";
import styles from "./DoctorAuthority.module.css";

export default function DoctorAuthority() {
  return (
    <section id="doctor" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.imageWrapper} animate-fade-up`}>
          <Image
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop"
            alt="Dr. S. Suganthi Prabakar"
            fill
            className={styles.image}
            sizes="(max-width: 992px) 100vw, 40vw"
          />
        </div>
        
        <div className={`${styles.content} animate-fade-up`} style={{ animationDelay: "0.2s" }}>
          <span className={styles.label}>Medical Director</span>
          <h2 className={styles.title}>Dr. S. Suganthi Prabakar</h2>
          
          <p className={styles.bio}>
            A leading voice in ophthalmology with over two decades of clinical excellence. 
            Dr. Suganthi Prabakar combines advanced surgical precision with a deeply empathetic 
            approach to patient care, ensuring world-class treatments right here in Puducherry.
          </p>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Qualifications</span>
              <span className={styles.detailValue}>MBBS, DO (Ophthalmology)</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Experience</span>
              <span className={styles.detailValue}>29+ Years of Clinical Practice</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Specializations</span>
              <span className={styles.detailValue}>Cataract Surgery, Glaucoma</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Philosophy</span>
              <span className={styles.detailValue}>Patient-First Care</span>
            </div>
          </div>

          <div className={styles.quoteWrapper}>
            <p className={styles.quote}>
              "Every patient deserves time, clarity, and compassionate care."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
