"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import styles from "./FAQSection.module.css";

const faqs = [
  {
    question: "What are the clinic timings?",
    answer: "We are open Monday through Saturday from 10:00 AM to 12:30 PM, and from 6:00 PM to 9:00 PM. We are closed on Sundays."
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book an appointment by calling us at +91 97873 26844 or messaging us on WhatsApp during our operating hours."
  },
  {
    question: "Do you perform cataract surgeries?",
    answer: "Yes, Dr. Suganthi Prabakar specializes in advanced, micro-incision cataract surgeries using premium intraocular lenses for faster recovery."
  },
  {
    question: "Where are you located?",
    answer: "Our clinic is located at No. 14, Perumal Kovil Street, Villianur, Puducherry - 605110."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.header} animate-fade-up`}>
          <span className={styles.label}>Patient Information</span>
          <h2 className={styles.title}>Frequently Asked Questions</h2>
          <p className={styles.description}>
            Find quick answers to common questions about our clinic, services, and booking process.
          </p>
        </div>

        <div className={`${styles.faqList} animate-fade-up`} style={{ animationDelay: "0.2s" }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div key={index} className={styles.faqItem}>
                <button 
                  className={styles.questionWrapper}
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.question}>{faq.question}</span>
                  <Plus 
                    size={24} 
                    className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`} 
                    strokeWidth={1.5}
                  />
                </button>
                <div className={`${styles.answerWrapper} ${isOpen ? styles.answerWrapperOpen : ""}`}>
                  <div className={styles.answerInner}>
                    <p className={styles.answer}>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
