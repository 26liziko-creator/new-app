
import styles from "./page.module.css";

export default function ContactPage() {
  return (
    <main className={styles.contact}>
      <section className={styles.title}>
        <h1>დაგვიკავშირდით</h1>
        <p>
          თუ გაქვთ შეკითხვები პროდუქციის ან გარანტიის შესახებ,
          დაგვიკავშირდით.
        </p>
      </section>

      <section className={styles.info}>
        <div className={styles.card}>
          <h2>ტელეფონი</h2>
          <p>+995 5XX XX XX XX</p>
        </div>

        <div className={styles.card}>
          <h2>ელფოსტა</h2>
          <p>info@example.ge</p>
        </div>

        <div className={styles.card}>
          <h2>მისამართი</h2>
          <p>თბილისი, საქართველო</p>
        </div>

        <div className={styles.card}>
          <h2>სამუშაო საათები</h2>
          <p>ორშაბათი – პარასკევი</p>
          <p>10:00 – 18:00</p>
        </div>
      </section>

         <section className={styles.products}>
        <h2>აღმოაჩინეთ ჩვენი პროდუქცია</h2>
        <p>დაათვალიერეთ პროდუქციის სრული კატალოგი.</p>
        <a href="/products" className={styles.productsButton}>
          პროდუქცია
        </a>
      </section>
    </main>
  );
}
