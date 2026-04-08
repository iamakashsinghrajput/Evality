"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const navLinks = [
  { label: "Product", href: "/product" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white border-b border-gray-200 shadow-sm"
            : "bg-white/0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative flex items-center h-16">
          <Link href="/" className="select-none shrink-0">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg text-[14px] font-medium transition-all duration-200 ${
                    isActive
                      ? "text-[#6357D9]"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/70"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-[#6357D9]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0 ml-auto">
            <a
              href="#login"
              className="px-4 py-2 text-[14px] font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100/70 transition-all duration-200"
            >
              Log in
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center px-5 py-2 text-[14px] font-semibold text-white rounded-lg transition-all duration-200 active:scale-[0.97] hover:shadow-md hover:shadow-[#6357D9]/20"
              style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}
            >
              Book a Demo
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col justify-center items-center w-4 gap-1">
              <span
                className={`block w-full h-[1.5px] bg-gray-700 rounded-full transition-all duration-300 origin-center ${
                  mobileOpen ? "rotate-45 translate-y-[3.25px]" : ""
                }`}
              />
              <span
                className={`block w-full h-[1.5px] bg-gray-700 rounded-full transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-full h-[1.5px] bg-gray-700 rounded-full transition-all duration-300 origin-center ${
                  mobileOpen ? "-rotate-45 -translate-y-[3.25px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      <div
        className={`fixed top-16 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-lg transition-all duration-300 md:hidden ${
          mobileOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-6 py-4 max-w-7xl mx-auto">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-3 px-3 text-[15px] font-medium rounded-lg transition-colors ${
                  isActive
                    ? "text-[#6357D9] bg-[#6357D9]/5"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="h-px bg-gray-100 my-3" />
          <a
            href="#login"
            onClick={() => setMobileOpen(false)}
            className="py-3 px-3 text-[15px] font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
          >
            Log in
          </a>
          <a
            href="#demo"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center px-5 py-3 text-[14px] font-semibold text-white rounded-lg transition-all active:scale-[0.98] hover:shadow-md hover:shadow-[#6357D9]/20"
            style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}
          >
            Book a Demo
          </a>
        </nav>
      </div>
    </>
  );
}
