


import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.about}>
          <h3>Support Center</h3>
          <p>თქვენი პროდუქციის მხარდაჭერა და გარანტიის ინფორმაცია.</p>
        </div>

        <div className={styles.links}>
          <h3>ნავიგაცია</h3>
          <Link href="/">მთავარი</Link>
          <Link href="/products">პროდუქცია</Link>
          <Link href="/contact">კონტაქტი</Link>
        </div>

        <div className={styles.info}>
          <h3>ინფორმაცია</h3>
          <Link href="">გარანტიის პირობები</Link>
          <a href="">ელფოსტა</a>
          <a href="">ტელეფონი</a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© All rights reserved | 2026</p>
      </div>
    </footer>
  );
};

export default Footer;
