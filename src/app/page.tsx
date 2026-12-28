"use client";

import TopBgVideo from "@/components/TopBgVideo";
import Navigation from "@/components/Navigation";
import VandaLogo from "@/components/VandaLogo";
import HorizontalAlbum from "@/components/HorizontalAlbum";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import heavy components to reduce initial bundle size
const AboutSection = dynamic(() => import("../components/AboutSection"), {
  loading: () => <div className="h-32 bg-black animate-pulse" />
});
const CraftsmanshipSection = dynamic(() => import("../components/CraftsmanshipSection"), {
  loading: () => <div className="h-32 bg-black animate-pulse" />
});
const BenefitsSection = dynamic(() => import("../components/BenefitsSection"), {
  loading: () => <div className="h-32 bg-black animate-pulse" />
});

export default function Home() {
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Ensure page opens from the top
    window.scrollTo(0, 0);

    // Show text immediately with logo and navigation
    setIsTextVisible(true);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div className="relative overflow-x-hidden w-full" style={{ minHeight: isMobile ? '100vh' : 'calc(100vh + 2500px)' }}>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://vanda-pantam.com/#organization",
                "name": "Vanda Handpan",
                "alternateName": ["وندا هندپن", "وندا پنتام"],
                "url": "https://vanda-pantam.com/",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://vanda-pantam.com/icon.webp"
                },
                "description": "سازهای هندپن دست‌ساز وندا، ساخته شده با دقت و عشق.",
                "sameAs": [
                  "https://www.instagram.com/vanda_pantam/",
                  "https://wa.me/989196075854"
                ],
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+989196075854",
                  "contactType": "customer service",
                  "availableLanguage": ["Persian", "English"]
                }
              },
              {
                "@type": "WebSite",
                "@id": "https://vanda-pantam.com/#website",
                "url": "https://vanda-pantam.com/",
                "name": "Vanda Handpan",
                "alternateName": "وندا هندپن",
                "inLanguage": "fa-IR",
                "publisher": {
                  "@id": "https://vanda-pantam.com/#organization"
                }
              }
            ]
          })
        }}
      />
      <Navigation />
      <VandaLogo />
      {/* Background layer */}
      <div className="fixed inset-0 w-full h-full bg-[#080808]" />

      {/* Content layer */}
      <div className="relative z-10">
        <TopBgVideo />
        <div
          aria-hidden="true"
          className="relative z-20 h-[4px] w-full pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.1) 70%, transparent 100%)',
            backdropFilter: 'blur(5px)'
          }}
        />
      </div>
      <HorizontalAlbum>
        {/* Social Media Icons */}
        <div
          className={`flex items-center justify-center gap-4 mt-3 sm:mt-4 transition-opacity duration-[2800ms] ease-in-out ${isTextVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
          {/* Instagram */}
          <a
            href="https://www.instagram.com/vanda_pantam/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 hover:scale-110 touch-target"
          >
            <svg
              className="w-6 h-6 text-yellow-400/60 group-hover:text-yellow-200/80 transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/989196075854"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 hover:scale-110 touch-target"
            title="+98 919 607 5854"
          >
            <svg
              className="w-6 h-6 text-yellow-400/60 group-hover:text-yellow-200/80 transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.892 3.488" />
            </svg>
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="group flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 hover:scale-110 touch-target"
          >
            <svg
              className="w-7 h-7 text-yellow-400/60 group-hover:text-yellow-200/80 transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 4.2.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.6.5-5.8.5-5.8s0-4.2-.5-5.8zM9.6 15.6V8.4l6.2 3.6z" />
            </svg>
          </a>
        </div>
      </HorizontalAlbum>

      {/* Spacer to separate main content from new sections - increased for large screens */}
      <div className="hidden bg-black md:block" style={{ height: 'calc(60vh + 16rem)' }}></div>
      <div className="h-20 bg-black md:hidden"></div>

      {/* New Sections for Extended Content - Desktop Only */}
      <div className="hidden lg:block">
        <AboutSection />

        <div className="h-8 bg-black"></div>
        <CraftsmanshipSection />

        <div className="h-8 bg-black"></div>
        <BenefitsSection />
      </div>

      {/* Mobile Sections */}
      {isMobile && (
        <div className="lg:hidden">
          <AboutSection />
          <CraftsmanshipSection />
          <BenefitsSection />
        </div>
      )}
    </div>
  );
}
