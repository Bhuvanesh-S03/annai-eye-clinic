"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>Annai Eye Care</div>
          <p className={styles.brandDesc}>
            Providing precision eye care and compassionate service to families in Villianur and Puducherry.
          </p>
        </div>

        <div>
          <h3 className={styles.columnTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li><Link href="#services" className={styles.linkItem}>Services</Link></li>
            <li><Link href="#trust" className={styles.linkItem}>Why Choose Us</Link></li>
            <li><Link href="#doctor" className={styles.linkItem}>Our Doctor</Link></li>
            <li><Link href="#experience" className={styles.linkItem}>Patient Journey</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={styles.columnTitle}>Contact</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="tel:+919787326844" className={styles.linkItem}>
                <Phone size={16} /> +91 97873 26844
              </a>
            </li>
            <li>
              <a href="https://wa.me/919787326844" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </li>
            <li>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                <MapPin size={16} /> No 14, Perumal Kovil St, Villianur
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={styles.columnTitle}>Hours</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <Clock size={16} />
              <span>
                Mon - Sat<br />
                10:00 AM - 12:30 PM<br />
                6:00 PM - 9:00 PM
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Annai Eye Care Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
