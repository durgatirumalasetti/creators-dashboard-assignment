import { Navbar } from "@/components/landing/Navbar/Navbar";
import { Hero } from "@/components/landing/Hero/Hero";
import styles from "./page.module.css";

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <Hero />
      </main>
    </div>
  );
}
