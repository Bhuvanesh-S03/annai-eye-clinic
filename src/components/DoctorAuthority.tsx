"use client";

import Image from "next/image";
import styles from "./DoctorAuthority.module.css";

export default function DoctorAuthority() {
  return (
    <section id="doctor" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.imageWrapper} animate-fade-up`}>
          <Image
            src="/doctor_placeholder.png"
            alt="Dr. Dinu Kumar Arthur"
            fill
            className={styles.image}
            sizes="(max-width: 992px) 100vw, 40vw"
          />
        </div>
        
        <div className={`${styles.content} animate-fade-up`} style={{ animationDelay: "0.2s" }}>
          <span className={styles.label}>Medical Director</span>
          <h2 className={styles.title}>Dr. Dinu Kumar Arthur</h2>
          
          <p className={styles.bio}>
            With extensive experience in ophthalmology, Dr. Dinu Kumar Arthur is committed to providing comprehensive eye care with a focus on accurate diagnosis, personalized treatment, and patient well-being.
          </p>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Qualifications</span>
              <span className={styles.detailValue}>MBBS, DO, DNB</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Experience</span>
              <span className={styles.detailValue}>Extensive Clinical Practice</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Specializations</span>
              <span className={styles.detailValue}>Cataract Evaluation, General Ophthalmology</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Philosophy</span>
              <span className={styles.detailValue}>Patient-First Care</span>
            </div>
          </div>

          <div className={styles.quoteWrapper}>
            <p className={styles.quote}>
              "Clear vision begins with compassionate and personalized care."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
