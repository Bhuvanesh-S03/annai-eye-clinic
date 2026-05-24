"use client";

import styles from "./PatientExperience.module.css";

const steps = [
  {
    title: "Book Appointment",
    description: "Schedule your visit easily via call or WhatsApp at your convenience."
  },
  {
    title: "Eye Evaluation",
    description: "Comprehensive testing using modern diagnostic equipment."
  },
  {
    title: "Diagnosis & Guidance",
    description: "Clear explanation of your eye health and available treatment options."
  },
  {
    title: "Treatment & Follow-up",
    description: "Personalized care plan with ongoing support for lasting vision health."
  }
];

export default function PatientExperience() {
  return (
    <section id="experience" className={styles.section}>
      <div className="container">
        <div className={`${styles.header} animate-fade-up`}>
          <span className={styles.label}>Patient Journey</span>
          <h2 className={styles.title}>How your visit works</h2>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`${styles.step} animate-fade-up`} 
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <div className={styles.stepNumber}>{index + 1}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
