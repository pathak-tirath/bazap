import Image from "next/image";
import { ProductGrid } from "./catalog-ui";
import { Icon } from "./icons";

export default function Home() {
  return (
    <main id="main-content" className="container">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> THE EVERYDAY EDIT
          </div>
          <h1 id="hero-title">
            Good finds.
            <br />
            <em>Better days.</em>
          </h1>
          <p>Little upgrades for the way you work, live and get out there.</p>
          <a href="#products" className="button button-lime">
            Explore the shop <Icon name="arrow" />
          </a>
        </div>
        <div className="hero-photo">
          <Image
            src="/bazap/hero.webp"
            alt="Olive daypack and a lime bottle on sunlit stone"
            fill
            preload
            sizes="(max-width: 640px) 100vw, 56vw"
          />
        </div>
      </section>

      <section id="products" className="catalog" aria-labelledby="products-title">
        <h2 id="products-title">All products</h2>
        <ProductGrid />
      </section>
    </main>
  );
}
