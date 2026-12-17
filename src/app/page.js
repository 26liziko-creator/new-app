import Image from "next/image";
import styles from "./page.module.css";
import Header from "../components/header/header";


export default function Home() {
  const name = null;
  const isLoaded = false;

  const headerVisible = true;

  return (
    <main className={styles.main}>
      <section className={styles.sec1}>
        <div className={styles.sec1Cont}>
          <p className={styles.info}>მომხმარებელთა მხარდაჭერა</p>
          <h1>გარანტია და საგარანტიო მომსახურება</h1>
          <p>
            თქვენი ტექნიკის დაცვა და ხარისხიანი მომსახურება
            ჩვენი პრიორიტეტია. გაეცანით საგარანტიო პირობებს
            და მიიღეთ საჭირო ინფორმაცია.
          </p>
        </div>
      </section>

      <section className={styles.sec2}>
        <h2>ყველაფერი გარანტიის შესახებ</h2>
        <p>
          საგარანტიო მომსახურება მომხმარებელს აძლევს შესაძლებლობას,
          პროდუქტის შეძენის შემდეგ აღმოაჩენილი ქარხნული ხარვეზების
          შემთხვევაში ისარგებლოს შესაბამისი მომსახურებით.
          გარანტიის პირობები განისაზღვრება კონკრეტული პროდუქტის
          საგარანტიო დოკუმენტით.
        </p>
      </section>

      <section className={styles.sec3}>
        <div className={styles.Image}>
          <img src="/garanty.jpg" alt="საგარანტიო მომსახურება" />
        </div>

        <div className={styles.Text}>
          <p className={styles.label}>საგარანტიო პირობები</p>
          <h2>თქვენი პროდუქტი დაცულია</h2>
          <p>
            საგარანტიო მომსახურებით სარგებლობისთვის საჭიროა
            პროდუქტის შეძენის დამადასტურებელი დოკუმენტი და
            საგარანტიო პირობების დაცვა.
          </p>
          <p>
            გარანტია, როგორც წესი, არ მოიცავს მომხმარებლის
            არასწორი გამოყენებით ან მექანიკური დაზიანებით
            გამოწვეულ შემთხვევებს. ზუსტი პირობები შეამოწმეთ
            საგარანტიო დოკუმენტში.
          </p>
        </div>
      </section>

      <section className={styles.categories}>
        <h2>საგარანტიო ინფორმაცია პროდუქტების მიხედვით</h2>

        <div className={styles.categories2}>
          <div className={styles.category}>
            <img src="/mobile.jpg" alt="მობილური ტელეფონები" />
            <h3>მობილური ტელეფონები</h3>
            <p>სმარტფონებისა და სხვა მობილური მოწყობილობების გარანტია.</p>
          </div>

          <div className={styles.category}>
            <img src="/tv.jpg" alt="ტელევიზორები" />
            <h3>ტელევიზორები</h3>
            <p>ტელევიზორებისა და აუდიო მოწყობილობების გარანტია.</p>
          </div>

          <div className={styles.category}>
            <img src="/household.jpg" alt="საყოფაცხოვრებო ტექნიკა" />
            <h3>საყოფაცხოვრებო ტექნიკა</h3>
            <p>მაცივრების, სარეცხი მანქანებისა და სხვა ტექნიკის გარანტია.</p>
          </div>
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


