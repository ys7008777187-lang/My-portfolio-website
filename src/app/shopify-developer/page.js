import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, FileCheck2, Smartphone } from "lucide-react";
import { getOptimizedUrl } from "../../lib/assetUrl";
import { GM_STORE_URL, GM_TRADE_URL, GM_CREDIT_URL } from "../../lib/siteConfig";
import styles from "./page.module.css";

const services = [
  {
    icon: Layers,
    title: "Catalogue Navigation & Pricing Clarity",
    description:
      "Structuring B2B collections, slide-out availability and price filters, carton-level pricing, Excl. GST labelling, and separate Request-a-Quote states for unpriced SKUs.",
  },
  {
    icon: FileCheck2,
    title: "Trade Onboarding & Credit Applications",
    description:
      "Replacing manual PDF/email account requests with structured multi-step Trade Account registration, passwordless email-code portal login, and digital credit application forms.",
  },
  {
    icon: Smartphone,
    title: "Mobile UX & End-to-End QA Reviews",
    description:
      "Auditing live Shopify storefronts on real mobile widths for sticky cart usability, filter drawer friction, broken states, form validation errors, and checkout clarity.",
  },
];

const snapshots = [
  {
    src: "/images/gm-imports-web/catalog-filters.png",
    alt: "GM Imports wholesale catalog with slide-out availability and price filters",
    caption: "Collection grid & filter drawer (historical build snapshot showing 384 in-stock SKUs)",
  },
  {
    src: "/images/gm-imports-web/trade-account-flow.png",
    alt: "GM Imports 3-step ABN Trade Account registration flow",
    caption: "3-step online Trade Account onboarding replacing manual emails",
  },
  {
    src: "/images/gm-imports-web/product-quote.png",
    alt: "GM Imports quote-only product state for wholesale buyers",
    caption: "Dedicated quote-on-request SKU state alongside priced carton items",
  },
];

export default function ShopifyDeveloperPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="shopify-heading">
        <div className={styles.container}>
          <span className={styles.eyebrow}>For Shopify &amp; B2B Wholesale Teams</span>
          <h1 id="shopify-heading" className={styles.title}>
            Shopify B2B Storefronts &amp; UX Improvements
          </h1>
          <p className={styles.lead}>
            I design, build and test practical Shopify stores where buyers can browse large
            catalogues clearly, request quotes, and complete trade onboarding without endless email
            back-and-forth.
          </p>

          <div className={styles.ctaRow}>
            <Link
              href="/contact/?type=project&source=shopify-developer"
              className={styles.primaryBtn}
            >
              <span>Discuss a Shopify project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={GM_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              <span>Visit GM Imports live</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="flagship-heading">
        <div className={styles.container}>
          <div className={styles.flagshipCard}>
            <div className={styles.flagshipMedia}>
              <img
                src={getOptimizedUrl("/images/gm-imports-web/home-hero.png")}
                alt="GM Imports Australia Shopify wholesale storefront hero"
                width={960}
                height={600}
                className={styles.flagshipImg}
              />
            </div>

            <div className={styles.flagshipBody}>
              <span className={styles.statusBadge}>Flagship Client Work · Remote</span>
              <h2 id="flagship-heading" className={styles.flagshipTitle}>
                GM Imports Australia
              </h2>
              <p className={styles.flagshipDesc}>
                I designed, built, and QA-tested a wholesale Shopify storefront for an Australian
                hospitality importer — covering Excl. GST carton pricing, quote-on-request items,
                a 3-step ABN Trade Account flow, passwordless email-code portal login, and a
                digital Credit Application — alongside on-page SEO, @gmimportsau social media,
                digital marketing campaigns, and print/packaging graphics.
              </p>
              <p className={styles.flagshipNote}>
                Historical build snapshot showed 384+ in-stock SKUs across 14 categories; live
                catalogue totals change over time.
              </p>

              <div className={styles.flagshipLinks}>
                <Link href="/work/10/" className={styles.primaryBtn}>
                  <span>Read case study</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={GM_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Live store <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={GM_TRADE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Trade account page <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={GM_CREDIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Credit application <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.snapshotGrid}>
            {snapshots.map((item) => (
              <figure key={item.src} className={styles.snapshotCard}>
                <div className={styles.snapshotMedia}>
                  <img
                    src={getOptimizedUrl(item.src)}
                    alt={item.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    className={styles.snapshotImg}
                  />
                </div>
                <figcaption className={styles.snapshotCaption}>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="services-heading">
        <div className={styles.container}>
          <h2 id="services-heading" className={styles.sectionTitle}>
            Where I can help
          </h2>
          <div className={styles.serviceGrid}>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className={styles.serviceCard}>
                  <Icon size={22} className={styles.serviceIcon} aria-hidden="true" />
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                </article>
              );
            })}
          </div>

          <div className={styles.bottomCta}>
            <div>
              <h2 className={styles.bottomTitle}>Planning a Shopify build or UX refresh?</h2>
              <p className={styles.bottomSubtitle}>
                Tell me what you want to build or improve and your rough timeline — I&apos;ll reply
                with a practical next step.
              </p>
            </div>
            <Link
              href="/contact/?type=project&source=shopify-developer-footer"
              className={styles.primaryBtn}
            >
              <span>Discuss a Shopify project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
