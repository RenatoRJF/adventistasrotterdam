"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { InstagramIcon, YoutubeIcon, FacebookIcon } from "./social-icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b border-blue-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 shadow-sm" : "bg-white/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-semibold tracking-[0.2em] text-slate-900 group-hover:text-blue-600 transition-colors">
            IASD
          </span>
          <span className="w-1 h-1 rounded-full bg-blue-600" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#inicio" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Início</Link>
          <Link href="/#sobre" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Sobre</Link>
          <Link href="/#estudos" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Estudos Bíblicos</Link>
          <Link href="/#videos" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Vídeos</Link>
          <Link href="/#visitar" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Visite-nos</Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 pr-4 border-r border-slate-200">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Instagram"><InstagramIcon size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="YouTube"><YoutubeIcon size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Facebook"><FacebookIcon size={20} /></a>
          </div>
          <Link href="/#visitar" className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-all shadow-[0_4px_14px_0_rgb(0,0,0,10%)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5">
            Planear Visita
          </Link>
          <button
            className="md:hidden text-slate-600 p-2"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-xl px-6 pb-6 pt-4 flex flex-col gap-4">
          {[
            { href: "/#inicio", label: "Início" },
            { href: "/#sobre", label: "Sobre" },
            { href: "/#estudos", label: "Estudos Bíblicos" },
            { href: "/#videos", label: "Vídeos" },
            { href: "/#visitar", label: "Visite-nos" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#visitar"
            className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-all mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Planear Visita
          </Link>
        </nav>
      )}
    </header>
  );
}
