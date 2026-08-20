import Banner from "@/components/Banner";
import Card from "@/components/Card";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Banner />
      <main className={styles.main}>
        <Card />
      </main>
    </div>
  );
}
