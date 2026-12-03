import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import products from "../data/products";
import "./Products.css";

function ProductCard({ product, index }) {
  const isExternal = product.type === "external";

  const body = (
    <>
      {product.storeRedirect && (
        <span
          className="product-tile-qr"
          title={`Scan to download ${product.name}`}
        >
          <img
            src={`/products/qr/${product.slug}.svg`}
            alt={`QR code to download ${product.name}`}
            loading="lazy"
          />
        </span>
      )}
      <div className="product-tile-icon">
        <img src={product.icon} alt={`${product.name} logo`} loading="lazy" />
      </div>
      <span className="product-tile-category">{product.category}</span>
      <h3>{product.name}</h3>
      <p>{product.summary}</p>
      <span className="product-tile-cta">
        {isExternal ? "Visit Website ↗" : "Learn More →"}
      </span>
    </>
  );

  return (
    <motion.div
      className="product-tile"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
    >
      {isExternal ? (
        <a
          href={product.website}
          target="_blank"
          rel="noopener noreferrer"
          className="product-tile-link"
          aria-label={`Visit the ${product.name} website (opens in a new tab)`}
        >
          {body}
        </a>
      ) : (
        <Link to={`/products/${product.slug}`} className="product-tile-link">
          {body}
        </Link>
      )}
    </motion.div>
  );
}

function Products() {
  return (
    <section className="products-showcase">
      <h2>Our Products</h2>
      <p className="products-showcase-intro">
        Apps we've designed, built and run, from bookings and finance to
        sports, food and field operations.
      </p>
      <div className="products-showcase-grid">
        {products.map((product, index) => (
          <ProductCard key={product.slug} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Products;
