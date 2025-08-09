"use client";

import type React from "react";
import { Helmet } from "react-helmet";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const SITE_URL = "https://balact.co.za";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const TWITTER_IMAGE = `${SITE_URL}/twitter-image.jpg`;
const LOGO = `${SITE_URL}/output.png`;
const CANONICAL = `${SITE_URL}/`;

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        {/* Basic Meta */}
        <title>Balact Bookkeeping Services</title>
        <meta
          name="description"
          content="Bookkeeping, tax compliance, automation, and financial strategy for businesses in Oakdene, Johannesburg, Gauteng, and across South Africa."
        />
        <meta
          name="keywords"
          content="bookkeeping, tax compliance, finance automation, accounting automation, tax strategies, financial planning, Balact, Johannesburg, Gauteng"
        />
        <meta name="author" content="Balact Experts" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index,follow" />

        {/* Open Graph */}
        <meta property="og:locale" content="en_ZA" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Financial Intelligence Hub — Balact" />
        <meta
          property="og:description"
          content="Bookkeeping, tax compliance, automation, and financial strategy for businesses in Oakdene, Johannesburg, Gauteng, and across South Africa."
        />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@Balact_Trading" />
        <meta name="twitter:title" content="Financial Intelligence Hub — Balact" />
        <meta
          name="twitter:description"
          content="Bookkeeping, tax compliance, automation, and financial strategy for businesses in Oakdene, Johannesburg, Gauteng, and across South Africa."
        />
        <meta name="twitter:image" content={TWITTER_IMAGE} />

        {/* Canonical */}
        <link rel="canonical" href={CANONICAL} />

        {/* JSON-LD: Organization */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Balact",
            url: SITE_URL,
            logo: LOGO,
            sameAs: [
              "https://www.linkedin.com/company/balact-bookkeeping-service",
              "https://x.com/Balact_Trading"
            ],
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+27 87 265 1345",
                contactType: "customer service",
                areaServed: "ZA",
                availableLanguage: ["English"]
              }
            ]
          })}
        </script>

        {/* JSON-LD: Local Business */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Balact Bookkeeping & Tax Compliance",
            image: OG_IMAGE,
            "@id": SITE_URL,
            url: SITE_URL,
            telephone: "+27 87 265 1345",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Oakdene Parks, Oakdene",
              addressLocality: "Johannesburg",
              addressRegion: "Gauteng",
              postalCode: "2190",
              addressCountry: "ZA"
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "-26.2265",
              longitude: "28.0631"
            },
            openingHours: "Mo-Fr 08:00-17:00",
            sameAs: [
              "https://www.linkedin.com/company/balact-bookkeeping-service",
              "https://x.com/Balact_Trading"
            ]
          })}
        </script>

        {/* JSON-LD: Service */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Bookkeeping",
            description: "Automated bookkeeping and reconciliation for SMBs",
            provider: {
              "@type": "LocalBusiness",
              name: "Balact"
            }
          })}
        </script>

        {/* JSON-LD: WebSite */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            url: SITE_URL,
            name: "Financial Intelligence Hub — Balact",
            potentialAction: {
              "@type": "SearchAction",
              target: `${SITE_URL}/search?q={search_term_string}`,
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
      </Helmet>

      {/* Main Content */}
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50">
        <Header />
        <Hero />
        <Services />
        <About />
        <Contact />
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
};

export default HomePage;
