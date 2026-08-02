// components/Hero.tsx

import Link from "next/link";

/**
 * Hero Component
 * Reusable homepage hero section.
 */
export default function Hero() {
  return (
    /**
     * Hero Section
     * Uses a semantic <section> for SEO and accessibility.
     */
    <section
      className="relative overflow-hidden bg-white"
      aria-labelledby="hero-heading"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          {/* Small Badge */}
          <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
            🚀 AI-Powered Growth for Local Businesses
          </div>

          {/* Main Heading */}
          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
          >
            Grow Your Local Business with{" "}
            <span className="text-blue-600">AI-Powered Websites</span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We help local service businesses generate more leads with modern
            websites, SEO, and AI automation.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Get Free Consultation
            </Link>

            <Link
              href="/services"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-800 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}