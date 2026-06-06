"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import styles from "./Navbar.module.css";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Trust", href: "#trust" },
  { label: "Our Doctor", href: "#doctor" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Image src="/eye_logo.jpg" alt="Arthur Eye Clinic Logo" width={32} height={32} className="rounded-md" />
          </div>
          <span className={styles.logoText}>Arthur Eye Clinic</span>
        </Link>
        
        <nav className={styles.navLinks}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.cta}>
          <Link href="#appointment" className={styles.ctaButton}>
            Book Appointment
          </Link>
          <button className={styles.menuButton} aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
