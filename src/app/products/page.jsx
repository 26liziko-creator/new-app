import React, { Suspense } from "react";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";
import Image from "next/image";

const ProductList = async ({ searchParams }) => {
  const { category } = await searchParams;

  // თუ category არ არის, URL-ში "undefined" აღარ ჩაიწერება
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  const res = await fetch(`http://localhost:3000/api/products${query}`);

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  const products = await res.json();
  console.log(products);

  return (

    
    <div className={styles.productListCont}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          id={product.id}
          imageUrl={product.image}
          price={product.price}
        />
      ))}
    </div>
  );
};

const ProductPage = ({ searchParams }) => {
return (
  <main className={styles.mainCont}>
    <div className={styles.banner}>
    <Image
  src="/banner.jpg"
  alt="Store banner"
  fill
  priority
/>
    </div>

    <h1>Product List:</h1>

    <Suspense fallback={<p>იტვირთება...</p>}>
      <ProductList searchParams={searchParams} />
    </Suspense>
  </main>
);
};

export default ProductPage;