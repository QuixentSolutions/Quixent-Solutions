// QR-code links: /products/<slug> opened directly on a phone goes straight to
// that app's store listing (Android -> Google Play, iPhone/iPad -> App Store).
// Only products with `storeRedirect: true` in src/data/products.js do this.
//
// Runs on Netlify before the React app loads, so the store opens without the
// website flashing first. Desktops, crawlers, and anything we can't identify
// fall through to the normal product page. Clicks inside the site use
// client-side routing and never reach this function, so the product page
// still works for people browsing the site on a phone.
//
// iPads that request the desktop site claim to be a Mac and can't be detected
// here; ProductDetail.js catches those in the browser.

import { getProduct } from "../../src/data/products.js";

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview/i;
const IOS = /iPhone|iPad|iPod/i;
const ANDROID = /Android/i;

export function storeUrlFor(pathname, userAgent = "") {
  const match = pathname.match(/^\/products\/([a-z0-9-]+)\/?$/i);
  if (!match) return null;

  const product = getProduct(match[1].toLowerCase());
  if (!product?.storeRedirect) return null;
  if (!userAgent || BOT.test(userAgent)) return null;

  if (IOS.test(userAgent)) return product.appStore || null;
  if (ANDROID.test(userAgent)) return product.playStore || null;
  return null;
}

export default async (request, context) => {
  if (request.method !== "GET" && request.method !== "HEAD") return;

  const target = storeUrlFor(
    new URL(request.url).pathname,
    request.headers.get("user-agent") || ""
  );
  if (!target) return; // fall through to the site

  // 302, not 301: phones must not cache this, so the target can change later
  // without reprinting the QR code.
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store",
      Vary: "User-Agent",
    },
  });
};

export const config = { path: "/products/*" };
