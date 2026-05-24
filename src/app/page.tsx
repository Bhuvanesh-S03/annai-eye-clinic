import styles from "./page.module.css";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TrustSection from "@/components/TrustSection";
import DoctorAuthority from "@/components/DoctorAuthority";
import PatientExperience from "@/components/PatientExperience";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <TrustSection />
      <DoctorAuthority />
      <PatientExperience />
      <Testimonials />
      <FAQSection />
    </main>
  );
}
