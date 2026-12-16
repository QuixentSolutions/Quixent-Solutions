import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import products, { getProduct } from "../data/products";
import Footer from "./Footer";
import "./Products.css";

// Light text on dark status bars, dark text on light ones.
const isDark = (hex = "#ffffff") => {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 160;
};

// The path the browser first loaded (QR scan, shared link), captured before
// any in-site navigation. Store redirects only apply to that first page.
const landingPath = window.location.pathname.replace(/\/$/, "").toLowerCase();

// Phones and tablets in "desktop site" mode hide their OS from the server, so
// the Netlify edge function can't redirect them. The touch screen gives them
// away in the browser:
//   - iPads (and iPhones on "Request Desktop Website") claim to be a Mac.
//   - Android in desktop mode (Samsung Fold/Tab unfolded and other large
//     screens default to it, in Chrome and Samsung Internet) claims to be
//     "X11; Linux x86_64" and drops the word "Android".
// Real Macs and Linux PCs have no touch points; Chromebooks say "CrOS".
const desktopModeStoreUrl = (product) => {
  const ua = navigator.userAgent;
  const touch = navigator.maxTouchPoints || 0;
  if (!touch || /bot|crawl|spider/i.test(ua)) return null;
  if (/Macintosh/.test(ua) && touch > 1) return product.appStore || null;
  if (/Linux/.test(ua) && !/Android|CrOS/.test(ua)) {
    return product.playStore || null;
  }
  return null;
};

function PhoneMockup({ screen, alt, eager = false }) {
  const bar = screen.bar || "#ffffff";
  return (
    <div className="phone">
      <div className="phone-screen">
        <div
          className={`phone-status ${isDark(bar) ? "phone-status-light" : ""}`}
          style={{ background: bar }}
        >
          <span>9:41</span>
          <span className="phone-island" aria-hidden="true" />
          <span className="phone-icons" aria-hidden="true">
            <i className="phone-signal" />
            <i className="phone-battery" />
          </span>
        </div>
        <img
          src={screen.src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          draggable="false"
        />
      </div>
    </div>
  );
}

function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  const isExternal = product?.type === "external";
  const storeUrl =
    product?.storeRedirect && landingPath === `/products/${product.slug}`
      ? desktopModeStoreUrl(product)
      : null;

  useEffect(() => {
    if (storeUrl) {
      window.location.replace(storeUrl);
      return;
    }
    if (isExternal) {
      // Products with their own website: send direct visitors there.
      window.location.replace(product.website);
      return;
    }
    window.scrollTo(0, 0);
    if (product) document.title = `${product.name} | Quixent Solutions`;
    return () => {
      document.title = "Quixent Solutions";
    };
  }, [product, isExternal, storeUrl]);

  if (!product) return <Navigate to="/#products" replace />;
  if (isExternal || storeUrl) return null;

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <main className="pd" style={{ "--accent": product.accent }}>
        <Link to="/#products" className="pd-back">
          ← All products
        </Link>

        <header className="pd-hero">
          <div className="pd-hero-icon">
            <img src={product.icon} alt={`${product.name} logo`} />
          </div>
          <div className="pd-hero-text">
            <span className="pd-category">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="pd-tagline">{product.tagline}</p>
            {product.platforms && (
              <p className="pd-platforms">
                Available on {product.platforms.join(" & ")}
              </p>
            )}
            <div className="pd-actions">
              {product.playStore && (
                <a
                  href={product.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-btn pd-btn-primary"
                >
                  Get it on Google Play ↗
                </a>
              )}
              {product.appStore && (
                <a
                  href={product.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-btn pd-btn-primary"
                >
                  Download on the App Store ↗
                </a>
              )}
              <Link to="/#contact" className="pd-btn pd-btn-secondary">
                Contact us
              </Link>
            </div>
          </div>
          {product.screens?.[0] && (
            <div className="pd-hero-phone">
              <PhoneMockup
                screen={product.screens[0]}
                alt={`${product.name} app: ${product.screens[0].caption}`}
                eager
              />
            </div>
          )}
        </header>

        <section className="pd-section pd-overview">
          <h2>About {product.name}</h2>
          {product.overview.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>

        {product.screens?.length > 0 && (
          <section className="pd-section">
            <h2>Inside the app</h2>
            <div
              className="pd-gallery"
              style={{ "--shots": Math.min(product.screens.length, 4) }}
            >
              {product.screens.map((screen) => (
                <figure key={screen.src} className="pd-shot">
                  <PhoneMockup
                    screen={screen}
                    alt={`${product.name} app: ${screen.caption}`}
                  />
                  <figcaption>{screen.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {product.features?.length > 0 && (
          <section className="pd-section">
            <h2>Key features</h2>
            <div className="pd-features">
              {product.features.map((f) => (
                <div key={f.title} className="pd-feature">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {product.audiences?.length > 0 && (
          <section className="pd-section">
            <h2>Who it's for</h2>
            <div className="pd-audiences">
              {product.audiences.map((a) => (
                <div key={a.title} className="pd-audience">
                  <h3>{a.title}</h3>
                  <ul>
                    {a.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {product.steps?.length > 0 && (
          <section className="pd-section">
            <h2>How it works</h2>
            <ol className="pd-steps">
              {product.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        <section className="pd-cta">
          <h2>Interested in {product.name}?</h2>
          <p>
            Want it for your business, or something like it built for you?
            Talk to us.
          </p>
          <Link to="/#contact" className="pd-btn">
            Get in touch
          </Link>
        </section>

        <section className="pd-section">
          <h2>More from Quixent</h2>
          <div className="pd-more">
            {others.map((p) =>
              p.type === "external" ? (
                <a
                  key={p.slug}
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={p.icon} alt="" />
                  {p.name} ↗
                </a>
              ) : (
                <Link key={p.slug} to={`/products/${p.slug}`}>
                  <img src={p.icon} alt="" />
                  {p.name}
                </Link>
              )
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default ProductDetail;
