"use client";

import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote: "The care and attention given to my father during his cataract surgery was exceptional. Dr. Dinu Kumar Arthur explained every step clearly, and the recovery was exactly as promised.",
    name: "Ramesh Kannan",
    detail: "Patient's Son"
  },
  {
    quote: "I've been visiting Arthur Eye Clinic for my diabetic retinopathy checks. The facility is spotless, the equipment is modern, and the entire team makes you feel completely at ease.",
    name: "Lakshmi Narayanan",
    detail: "Patient since 2018"
  },
  {
    quote: "Finding a good eye doctor for kids is tough. The patience and warmth shown towards my 6-year-old daughter was wonderful. We wouldn't go anywhere else.",
    name: "Priya Selvam",
    detail: "Mother of patient"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <div className={`${styles.header} animate-fade-up`}>
          <span className={styles.label}>Patient Stories</span>
          <h2 className={styles.title}>What our families say</h2>
        </div>

        <div className={styles.testimonialsList}>
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className={`${styles.testimonial} animate-fade-up`} 
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <p className={styles.quote}>"{testimonial.quote}"</p>
              <div className={styles.author}>
                <span className={styles.authorName}>{testimonial.name}</span>
                <span className={styles.authorDetail}>{testimonial.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
