import Image from "next/image";
import styles from "./card.module.css";

export default function Card() {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src="/images/card-venue.jpg"
          alt="banquet hall"
          fill
          sizes="(max-width: 600px) 100vw, 320px"
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>The Bloom Pavilion</h2>
        <p className={styles.description}>
          A stunning bouquet hall where love blossoms and unforgettable memories are made.
        </p>
      </div>
    </article>
  );
}
