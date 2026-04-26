# IASD Rotterdam Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert a static HTML landing page for a Portuguese-speaking Adventist church in Rotterdam into a production-ready Next.js 16 website with proper React component architecture.

**Architecture:** Next.js 16 App Router with Server Components by default. Only the sticky header needs `"use client"` for scroll detection. All sections are extracted into focused components under `components/`. Two routes: homepage (`/`) and King's Day event page (`/kings-day`).

**Tech Stack:** Next.js 16.2.3, React 19, TypeScript, Tailwind CSS v4, lucide-react, next/font (Inter)

---

## File Structure

```
app/
  layout.tsx              — root layout: Inter font, lang="pt", metadata
  page.tsx                — homepage: composes all section components
  globals.css             — Tailwind imports + custom animations + utility classes
  kings-day/
    page.tsx              — King's Day event page
components/
  header.tsx              — sticky nav with scroll effect ("use client")
  hero.tsx                — hero with animated gradient blobs
  quick-info.tsx          — 4 info cards strip
  event-banner.tsx        — seasonal event banner (King's Day)
  about.tsx               — welcome / identity section
  pastor.tsx              — pastor profile card
  bible-studies.tsx       — 6 study cards grid
  videos.tsx              — YouTube featured + sidebar layout
  instagram-feed.tsx      — horizontal scroll cards
  social-links.tsx        — social media buttons row
  visit-us.tsx            — directions + Google Maps iframe
  dutch-union.tsx         — official connection strip
  footer.tsx              — full site footer
```

---

### Task 1: Setup — Dependencies, Globals, Layout

**Files:**
- Modify: `package.json` (add lucide-react)
- Modify: `app/globals.css` (replace with project styles)
- Modify: `app/layout.tsx` (Inter font, lang="pt", metadata)

- [ ] **Step 1: Install lucide-react**

Run:
```bash
cd /Users/renatoferreira/dev/projects/adventistasrotterdam && npm install lucide-react
```
Expected: lucide-react added to package.json dependencies

- [ ] **Step 2: Replace globals.css**

Replace `app/globals.css` with:

```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-inter);
  --color-background: #faf9f8;
  --color-foreground: #0f172a;
}

/* Animated gradient blobs for hero */
@keyframes float {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}

.glass-blob {
  position: absolute;
  filter: blur(80px);
  z-index: -1;
  opacity: 0.6;
  animation: float 20s infinite ease-in-out alternate;
}

/* Hide scrollbar for horizontal sliders */
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-inter), sans-serif;
  background-color: #faf9f8;
  color: #0f172a;
}
```

- [ ] **Step 3: Update layout.tsx**

Replace `app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IASD Roterdão | Comunidade de Língua Portuguesa",
  description:
    "Igreja Adventista do Sétimo Dia de língua portuguesa em Roterdão, Holanda. Estudos bíblicos, cultos ao sábado e uma comunidade acolhedora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`${inter.variable} antialiased`}>
      <body className="min-h-full flex flex-col selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Verify dev server starts**

Run:
```bash
cd /Users/renatoferreira/dev/projects/adventistasrotterdam && npm run dev
```
Expected: Server starts without errors on localhost:3000

- [ ] **Step 5: Commit**

```bash
git add app/globals.css app/layout.tsx package.json package-lock.json
git commit -m "feat: setup Inter font, Portuguese metadata, and global styles"
```

---

### Task 2: Header Component

**Files:**
- Create: `components/header.tsx`

- [ ] **Step 1: Create the header component**

Create `components/header.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Instagram, Youtube, Facebook, Menu } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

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
          <Link href="/#inicio" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Início
          </Link>
          <Link href="/#sobre" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Sobre
          </Link>
          <Link href="/#estudos" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Estudos Bíblicos
          </Link>
          <Link href="/#videos" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Vídeos
          </Link>
          <Link href="/#visitar" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Visite-nos
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 pr-4 border-r border-slate-200">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="YouTube">
              <Youtube size={20} />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Facebook">
              <Facebook size={20} />
            </a>
          </div>
          <Link
            href="/#visitar"
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-all shadow-[0_4px_14px_0_rgb(0,0,0,10%)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5"
          >
            Planear Visita
          </Link>
          <button className="md:hidden text-slate-600 p-2" aria-label="Menu">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/header.tsx
git commit -m "feat: add sticky header component with scroll effect"
```

---

### Task 3: Hero Component

**Files:**
- Create: `components/hero.tsx`

- [ ] **Step 1: Create the hero component**

Create `components/hero.tsx`:

```tsx
import { MapPin, Globe, Calendar } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]"
    >
      {/* Background Orbs */}
      <div className="glass-blob w-[500px] h-[500px] bg-blue-100/50 rounded-full top-0 left-[-10%]" />
      <div
        className="glass-blob w-[600px] h-[600px] bg-indigo-50/40 rounded-full bottom-[-10%] right-[-10%]"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="glass-blob w-[400px] h-[400px] bg-sky-100/40 rounded-full top-[20%] right-[20%]"
        style={{ animationDelay: "-10s" }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-blue-100 backdrop-blur-sm shadow-sm mb-8">
          <span className="text-xs font-medium text-blue-800 uppercase tracking-widest">
            Bem-vindo à Família
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-900 leading-[1.1] mb-6">
          Uma comunidade de{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">
            fé e esperança
          </span>{" "}
          em Roterdão.
        </h1>

        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl font-normal leading-relaxed">
          Bem-vindo à Igreja Adventista do Sétimo Dia de língua portuguesa. Um
          lugar para estudar a Bíblia, encontrar amizade verdadeira e celebrar
          juntos.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-14">
          <a
            href="#visitar"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]"
          >
            Visite-nos este Sábado
          </a>
          <a
            href="#estudos"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-all shadow-sm"
          >
            Começar Estudo Bíblico
          </a>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/50 border border-slate-200/60 backdrop-blur-sm text-xs font-medium text-slate-600">
            <MapPin size={14} /> Roterdão, Holanda
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/50 border border-slate-200/60 backdrop-blur-sm text-xs font-medium text-slate-600">
            <Globe size={14} /> Língua Portuguesa
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/50 border border-slate-200/60 backdrop-blur-sm text-xs font-medium text-slate-600">
            <Calendar size={14} /> Sábados às 10h00
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/hero.tsx
git commit -m "feat: add hero section with animated gradient blobs"
```

---

### Task 4: Quick Info Strip Component

**Files:**
- Create: `components/quick-info.tsx`

- [ ] **Step 1: Create the quick-info component**

Create `components/quick-info.tsx`:

```tsx
import { Clock, MapPin, User, Info } from "lucide-react";

const cards = [
  {
    icon: Clock,
    title: "Horário dos Cultos",
    line1: "Sábado 10:00 - Escola Sabatina",
    line2: "Sábado 11:15 - Culto Divino",
  },
  {
    icon: MapPin,
    title: "Morada",
    line1: "Rotterdam Centrum",
    line2Link: { text: "Ver no mapa", href: "#visitar" },
  },
  {
    icon: User,
    title: "Falar com o Pastor",
    line1: "Aconselhamento e Oração",
    line2Link: { text: "Contactar", href: "#pastor" },
  },
  {
    icon: Info,
    title: "Primeira Visita?",
    line1: "Será muito bem-vindo!",
    line2: "Saiba o que esperar.",
  },
] as const;

export function QuickInfo() {
  return (
    <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20 mb-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <card.icon className="text-blue-600" size={20} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500">
                {card.line1}
                <br />
                {"line2Link" in card && card.line2Link ? (
                  <a
                    href={card.line2Link.href}
                    className="text-blue-600 hover:underline"
                  >
                    {card.line2Link.text}
                  </a>
                ) : (
                  "line2" in card && card.line2
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/quick-info.tsx
git commit -m "feat: add quick info strip with 4 info cards"
```

---

### Task 5: Event Banner Component

**Files:**
- Create: `components/event-banner.tsx`

- [ ] **Step 1: Create the event-banner component**

Create `components/event-banner.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, Crown } from "lucide-react";

export function EventBanner() {
  return (
    <section id="evento-especial" className="max-w-7xl mx-auto px-6 mb-24">
      <div className="relative w-full rounded-3xl overflow-hidden shadow-sm border border-slate-200 group">
        {/* Background */}
        <div className="absolute inset-0 bg-slate-900">
          <Image
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop"
            alt="Evento Especial"
            fill
            className="object-cover opacity-50 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 p-8 md:p-12 lg:p-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 backdrop-blur-md mb-6">
            <Crown className="text-orange-400" size={16} />
            <span className="text-xs font-medium text-orange-300 uppercase tracking-widest">
              Especial Dia do Rei
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-4">
            Celebração Jovem e Convívio
          </h2>
          <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl">
            Junte-se à nossa comunidade para um sábado inesquecível focado na
            juventude. Louvor vibrante, uma mensagem inspiradora e um grande
            almoço de convívio num espírito de alegria.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
              <Calendar size={18} className="text-orange-400" />
              27 de Abril, às 10h00
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-500" />
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
              <Users size={18} className="text-orange-400" />
              Aberto a todos
            </div>
          </div>

          <Link
            href="/kings-day"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]"
          >
            Saber mais sobre o evento
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/event-banner.tsx
git commit -m "feat: add King's Day event banner component"
```

---

### Task 6: About Section Component

**Files:**
- Create: `components/about.tsx`

- [ ] **Step 1: Create the about component**

Create `components/about.tsx`:

```tsx
import { CheckCheck, Heart, ImageIcon } from "lucide-react";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-medium text-slate-500 mb-6 uppercase tracking-widest">
              A Nossa Identidade
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">
              Um pedaço de casa em pleno coração da Holanda.
            </h2>
            <p className="text-base text-slate-600 mb-6 leading-relaxed">
              Somos uma comunidade Adventista do Sétimo Dia vibrante, unida pela
              língua portuguesa e pela nossa fé em Jesus Cristo. Quer seja
              estudante, emigrante recente ou residente de longa data na Holanda,
              aqui encontrará uma família espiritual.
            </p>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">
              Celebramos a alegria da salvação, estudamos profundamente as
              Escrituras e aguardamos com esperança o breve retorno de Cristo. A
              nossa cultura calorosa mistura-se com o respeito e reverência a
              Deus.
            </p>

            <ul className="space-y-4">
              {[
                "Estudo aprofundado da Bíblia",
                "Comunhão e amizade genuína",
                "Adoração reverente e alegre",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <CheckCheck size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-slate-100 overflow-hidden relative border border-slate-200">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-50 flex items-center justify-center">
                <ImageIcon className="text-slate-300" size={64} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>

            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 max-w-[240px] backdrop-blur-md hidden md:block">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
                <Heart size={20} />
              </div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1 tracking-tight">
                Família na Fé
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Um ambiente seguro e acolhedor para todas as gerações crescerem
                em Cristo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/about.tsx
git commit -m "feat: add about section component"
```

---

### Task 7: Pastor Profile Component

**Files:**
- Create: `components/pastor.tsx`

- [ ] **Step 1: Create the pastor component**

Create `components/pastor.tsx`:

```tsx
import { Phone, Mail, HandHeart, UserCircle } from "lucide-react";

export function Pastor() {
  return (
    <section id="pastor" className="py-24 bg-blue-50/40">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-blue-100/50 flex flex-col md:flex-row gap-10 items-center md:items-start relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-[100px] -z-10" />

          {/* Photo placeholder */}
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl bg-slate-100 shrink-0 border border-slate-200 shadow-inner flex items-center justify-center overflow-hidden">
            <UserCircle className="text-slate-300" size={64} />
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs font-medium text-blue-600 mb-2 uppercase tracking-widest">
              Liderança Espiritual
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900 mb-1">
              Pr. João Silva
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Pastor Titular da Comunidade
            </p>

            <div className="pl-4 border-l-2 border-blue-200 mb-6">
              <p className="text-base text-slate-700 italic font-medium leading-relaxed">
                &ldquo;A nossa missão é preparar um povo para o retorno de
                Jesus, refletindo o Seu amor na nossa comunidade em
                Roterdão.&rdquo;
              </p>
            </div>

            <p className="text-sm text-slate-600 mb-8 leading-relaxed max-w-lg">
              Com anos de experiência no ministério pastoral europeu, o Pr. João
              dedica-se ao aconselhamento familiar, estudo aprofundado das
              profecias e a guiar a igreja numa caminhada de fé sincera.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-medium transition-colors border border-emerald-100"
              >
                <Phone size={16} /> WhatsApp
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 text-slate-700 hover:bg-slate-100 text-xs font-medium transition-colors border border-slate-200"
              >
                <Mail size={16} /> Email
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-medium transition-colors border border-blue-100"
              >
                <HandHeart size={16} /> Pedido de Oração
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/pastor.tsx
git commit -m "feat: add pastor profile section component"
```

---

### Task 8: Bible Studies Component

**Files:**
- Create: `components/bible-studies.tsx`

- [ ] **Step 1: Create the bible-studies component**

Create `components/bible-studies.tsx`:

```tsx
import {
  BookOpen,
  Eye,
  Home,
  HeartHandshake,
  BookMarked,
  Users,
  ArrowRight,
} from "lucide-react";

const studies = [
  {
    icon: BookOpen,
    title: "Iniciantes na Fé",
    description:
      "Conceitos básicos sobre Deus, Jesus, a Salvação e como ler a Bíblia.",
    cta: "Inscrever-se",
    featured: false,
  },
  {
    icon: Eye,
    title: "Profecias Bíblicas",
    description:
      "Um estudo profundo dos livros de Daniel e Apocalipse para os nossos dias.",
    cta: "Inscrever-se",
    featured: false,
  },
  {
    icon: Home,
    title: "Família e Relacionamentos",
    description:
      "Princípios bíblicos para casamentos fortes e educação de filhos.",
    cta: "Inscrever-se",
    featured: false,
  },
  {
    icon: HeartHandshake,
    title: "Esperança Viva",
    description:
      "Como encontrar paz mental e esperança em tempos de crise e ansiedade.",
    cta: "Inscrever-se",
    featured: false,
  },
  {
    icon: BookMarked,
    title: "Crenças Adventistas",
    description:
      "Conheça as 28 crenças fundamentais da Igreja Adventista do Sétimo Dia.",
    cta: "Inscrever-se",
    featured: false,
  },
  {
    icon: Users,
    title: "Pequenos Grupos",
    description:
      "Junte-se a um grupo nas casas para oração e estudo comunitário.",
    cta: "Encontrar Grupo",
    featured: true,
  },
];

export function BibleStudies() {
  return (
    <section id="estudos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
            Descubra a Verdade.
          </h2>
          <p className="text-base text-slate-600">
            Oferecemos diversos cursos bíblicos gratuitos para todos os níveis.
            Estude online, em grupo ou no conforto de sua casa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studies.map((study) => (
            <a
              key={study.title}
              href="#"
              className={`group block p-6 rounded-3xl border shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.15)] transition-all duration-300 ${
                study.featured
                  ? "bg-blue-50/50 border-blue-100 hover:border-blue-200"
                  : "bg-white border-slate-100 hover:border-blue-100"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-colors ${
                  study.featured
                    ? "bg-blue-100 text-blue-600"
                    : "bg-slate-50 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600"
                }`}
              >
                <study.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-slate-900 mb-2">
                {study.title}
              </h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                {study.description}
              </p>
              <div className="flex items-center gap-2 text-xs font-medium text-blue-600 group-hover:translate-x-1 transition-transform">
                {study.cta} <ArrowRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/bible-studies.tsx
git commit -m "feat: add bible studies section with 6 study cards"
```

---

### Task 9: Videos Section Component

**Files:**
- Create: `components/videos.tsx`

- [ ] **Step 1: Create the videos component**

Create `components/videos.tsx`:

```tsx
import { Play, Video, Youtube } from "lucide-react";

const sideVideos = [
  {
    title: "Estudo de Escola Sabatina: O Grande Conflito",
    meta: "Série • 45 min",
  },
  {
    title: "Especial Dia do Rei - Coro Jovem",
    meta: "Música • 5 min",
  },
  {
    title: "Abertura de Sábado em Família",
    meta: "Devocional • 15 min",
  },
];

export function Videos() {
  return (
    <section
      id="videos"
      className="py-24 bg-slate-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
              Mensagens &amp; Adoração
            </h2>
            <p className="text-slate-400 text-sm">
              Assista aos nossos cultos semanais e estudos especiais.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors border border-white/10 backdrop-blur-md"
          >
            <Youtube className="text-red-500" size={18} /> Visitar Canal
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Video */}
          <div className="lg:col-span-8 group cursor-pointer">
            <div className="relative aspect-video rounded-3xl bg-slate-800 overflow-hidden mb-4 border border-slate-700">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                <Video className="text-slate-600" size={64} />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center z-20 group-hover:scale-110 group-hover:bg-blue-600/90 transition-all border border-white/30">
                <Play className="text-white ml-1" size={24} />
              </div>
              <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                <span className="px-2 py-1 rounded bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  Novo
                </span>
                <span className="px-2 py-1 rounded bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium">
                  Culto Divino
                </span>
              </div>
            </div>
            <h3 className="text-xl font-medium tracking-tight group-hover:text-blue-400 transition-colors">
              A Esperança que não falha | Culto de Sábado
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              Transmitido há 2 dias • 1:15:30
            </p>
          </div>

          {/* Side Videos */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {sideVideos.map((video) => (
              <div key={video.title} className="flex gap-4 group cursor-pointer">
                <div className="relative w-40 aspect-video rounded-xl bg-slate-800 overflow-hidden shrink-0 border border-slate-700">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play
                      className="text-slate-500 group-hover:text-white transition-colors"
                      size={20}
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-sm font-medium line-clamp-2 leading-snug group-hover:text-blue-400 transition-colors">
                    {video.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{video.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/videos.tsx
git commit -m "feat: add videos section with featured and sidebar layout"
```

---

### Task 10: Instagram Feed Component

**Files:**
- Create: `components/instagram-feed.tsx`

- [ ] **Step 1: Create the instagram-feed component**

Create `components/instagram-feed.tsx`:

```tsx
import { Instagram, Camera, ArrowLeft, ArrowRight } from "lucide-react";

const posts = [
  {
    bg: "bg-slate-200",
    caption: "Sábado abençoado com a nossa juventude!",
    time: "Há 1 dia",
  },
  {
    bg: "bg-blue-100/80",
    caption: "Momentos especiais do nosso retiro espiritual de outono.",
    time: "Há 3 dias",
  },
  {
    bg: "bg-slate-300",
    caption: "Ação comunitária: distribuindo amor e esperança pela cidade.",
    time: "Há 1 semana",
  },
  {
    bg: "bg-sky-50",
    caption: "O nosso coro infantil a preparar-se para o grande dia!",
    time: "Há 2 semanas",
  },
  {
    bg: "bg-slate-200",
    caption: "Batismo de primavera. Vidas transformadas pela graça de Deus.",
    time: "Há 3 semanas",
  },
  {
    bg: "bg-blue-50",
    caption: "Estudo bíblico em pequenos grupos. Junte-se a nós!",
    time: "Há 1 mês",
  },
];

export function InstagramFeed() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Camera className="text-blue-600 mb-4 mx-auto" size={32} />
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mb-2">
            Comunidade em Ação
          </h2>
          <p className="text-sm text-slate-500">
            Acompanhe o nosso dia a dia no Instagram{" "}
            <a
              href="#"
              className="text-blue-600 font-medium hover:underline"
            >
              @iasd.roterdao
            </a>
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 -mx-6 px-6 md:mx-0 md:px-0">
          {posts.map((post) => (
            <a
              key={post.caption}
              href="#"
              className="snap-start shrink-0 w-[260px] md:w-[300px] aspect-[3/4] relative rounded-3xl overflow-hidden block group shadow-sm border border-slate-100"
            >
              <div className={`absolute inset-0 ${post.bg}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

              <div className="absolute inset-0 flex items-center justify-center">
                <Instagram
                  className="text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 drop-shadow-md"
                  size={48}
                />
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-sm font-medium line-clamp-2 leading-snug">
                  {post.caption}
                </p>
                <p className="text-xs text-white/70 mt-2">{post.time}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-4 text-slate-400 md:hidden">
          <ArrowLeft size={16} />
          <span className="text-xs font-medium uppercase tracking-wider">
            Deslize para ver mais
          </span>
          <ArrowRight size={16} />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/instagram-feed.tsx
git commit -m "feat: add Instagram feed horizontal scroll section"
```

---

### Task 11: Social Links Component

**Files:**
- Create: `components/social-links.tsx`

- [ ] **Step 1: Create the social-links component**

Create `components/social-links.tsx`:

```tsx
import { Instagram, Youtube, Facebook, Music } from "lucide-react";

const links = [
  {
    icon: Instagram,
    label: "Instagram",
    hoverBorder: "hover:border-blue-300",
    hoverText: "hover:text-blue-600",
  },
  {
    icon: Youtube,
    label: "YouTube",
    hoverBorder: "hover:border-red-300",
    hoverText: "hover:text-red-600",
  },
  {
    icon: Facebook,
    label: "Facebook",
    hoverBorder: "hover:border-blue-300",
    hoverText: "hover:text-blue-600",
  },
  {
    icon: Music,
    label: "Spotify (Coro)",
    hoverBorder: "hover:border-emerald-300",
    hoverText: "hover:text-emerald-600",
  },
];

export function SocialLinks() {
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-4 md:gap-8">
        {links.map((link) => (
          <a
            key={link.label}
            href="#"
            className={`flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-slate-200 ${link.hoverBorder} hover:shadow-sm transition-all text-slate-700 ${link.hoverText} font-medium text-sm`}
          >
            <link.icon size={20} /> {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/social-links.tsx
git commit -m "feat: add social links section"
```

---

### Task 12: Visit Us Component

**Files:**
- Create: `components/visit-us.tsx`

- [ ] **Step 1: Create the visit-us component**

Create `components/visit-us.tsx`:

```tsx
import { MapPin, Bus, Route, Map } from "lucide-react";

export function VisitUs() {
  return (
    <section id="visitar" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6">
              Venha adorar connosco.
            </h2>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">
              As nossas portas estão abertas para todos. Se está de visita a
              Roterdão ou mora na região, adoraríamos recebê-lo este Sábado. O
              ambiente é acolhedor, a mensagem é bíblica e o café no final é
              garantido.
            </p>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="mt-1 text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">
                    Local de Culto
                  </h4>
                  <p className="text-sm text-slate-600">
                    Igreja Adventista do Sétimo Dia
                    <br />
                    Rotterdam Centrum
                    <br />
                    Rua Exemplo, 123, 3011 AA, Roterdão
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 text-blue-600">
                  <Bus size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">
                    Como chegar
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    A 5 minutos a pé da Estação Central de Roterdão. Há
                    estacionamento pago nas ruas adjacentes (gratuito após as
                    18h) e garagens próximas.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm"
              >
                <Route size={18} /> Obter Direções
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm"
              >
                <Map size={18} /> Abrir no Google Maps
              </a>
            </div>
          </div>

          {/* Google Maps iframe */}
          <div className="relative w-full aspect-square md:aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2460.7!2d4.4777!3d51.9244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUm90dGVyZGFt!5e0!3m2!1sen!2snl!4v1"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização IASD Roterdão"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/visit-us.tsx
git commit -m "feat: add visit-us section with Google Maps iframe"
```

---

### Task 13: Dutch Union + Footer Components

**Files:**
- Create: `components/dutch-union.tsx`
- Create: `components/footer.tsx`

- [ ] **Step 1: Create the dutch-union component**

Create `components/dutch-union.tsx`:

```tsx
import { ShieldCheck } from "lucide-react";

export function DutchUnion() {
  return (
    <section className="py-12 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-4">
          Parte integrante de
        </p>
        <a
          href="#"
          className="group flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-slate-50 transition-colors"
        >
          <ShieldCheck
            className="text-slate-300 group-hover:text-blue-600 transition-colors"
            size={28}
          />
          <div className="text-left">
            <h5 className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">
              Kerkgenootschap der Zevende-dags Adventisten
            </h5>
            <p className="text-xs text-slate-500">
              União Holandesa da Igreja Adventista do Sétimo Dia
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create the footer component**

Create `components/footer.tsx`:

```tsx
import Link from "next/link";
import { Instagram, Youtube, Facebook, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 text-white">
              <span className="text-xl font-semibold tracking-[0.2em]">IASD</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Uma comunidade de língua portuguesa em Roterdão, dedicada a amar a
              Deus, amar as pessoas e preparar o mundo para o breve retorno de
              Jesus Cristo.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              <li><Link href="/#inicio" className="text-sm hover:text-white transition-colors">Início</Link></li>
              <li><Link href="/#sobre" className="text-sm hover:text-white transition-colors">Sobre a Igreja</Link></li>
              <li><Link href="/#estudos" className="text-sm hover:text-white transition-colors">Estudos Bíblicos</Link></li>
              <li><Link href="/#videos" className="text-sm hover:text-white transition-colors">Sermões online</Link></li>
              <li><Link href="/#visitar" className="text-sm hover:text-white transition-colors">Planear uma visita</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">
              Ministérios
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm hover:text-white transition-colors">Escola Sabatina</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Ministério Jovem (JA)</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Desbravadores</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Ministério da Mulher</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Ação Solidária Adventista</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-blue-500 shrink-0" size={18} />
                <span className="text-sm">
                  Rua Exemplo
                  <br />
                  3011 AA, Roterdão
                  <br />
                  Holanda
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-500 shrink-0" size={18} />
                <a
                  href="mailto:info@iasdroterdao.nl"
                  className="text-sm hover:text-white transition-colors"
                >
                  info@iasdroterdao.nl
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-blue-500 shrink-0" size={18} />
                <span className="text-sm">+31 6 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Igreja Adventista do Sétimo Dia -
            Roterdão (Língua Portuguesa). Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">
              Adventist.org
            </a>
            <span className="text-slate-800">&bull;</span>
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">
              Adventist.nl
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/dutch-union.tsx components/footer.tsx
git commit -m "feat: add Dutch Union strip and footer components"
```

---

### Task 14: Homepage — Compose All Sections

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace page.tsx with all sections composed**

Replace `app/page.tsx` with:

```tsx
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { QuickInfo } from "@/components/quick-info";
import { EventBanner } from "@/components/event-banner";
import { About } from "@/components/about";
import { Pastor } from "@/components/pastor";
import { BibleStudies } from "@/components/bible-studies";
import { Videos } from "@/components/videos";
import { InstagramFeed } from "@/components/instagram-feed";
import { SocialLinks } from "@/components/social-links";
import { VisitUs } from "@/components/visit-us";
import { DutchUnion } from "@/components/dutch-union";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <QuickInfo />
      <EventBanner />
      <About />
      <Pastor />
      <BibleStudies />
      <Videos />
      <InstagramFeed />
      <SocialLinks />
      <VisitUs />
      <DutchUnion />
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Verify the page renders**

Run:
```bash
npm run dev
```
Expected: Full page renders at localhost:3000 matching the original HTML design

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: compose homepage with all section components"
```

---

### Task 15: King's Day Event Page

**Files:**
- Create: `app/kings-day/page.tsx`

- [ ] **Step 1: Create the King's Day page**

Create `app/kings-day/page.tsx`:

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  Crown,
  Calendar,
  Clock,
  MapPin,
  Users,
  Music,
  BookOpen,
  ChefHat,
  ArrowLeft,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dia do Rei — Celebração Jovem | IASD Roterdão",
  description:
    "Junte-se à nossa celebração especial do Dia do Rei com louvor jovem, mensagem inspiradora e almoço de convívio. 27 de Abril às 10h00.",
};

const schedule = [
  { time: "10:00", title: "Escola Sabatina Especial", icon: BookOpen, description: "Estudo interativo com os jovens sobre esperança e propósito." },
  { time: "11:15", title: "Culto de Celebração", icon: Music, description: "Louvor vibrante liderado pelo coro jovem e mensagem inspiradora." },
  { time: "12:30", title: "Almoço de Convívio", icon: ChefHat, description: "Grande almoço comunitário num espírito de alegria e união." },
];

export default function KingsDay() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <Image
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop"
            alt="Celebração do Dia do Rei"
            fill
            className="object-cover opacity-30 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 backdrop-blur-md mb-8">
            <Crown className="text-orange-400" size={18} />
            <span className="text-sm font-medium text-orange-300 uppercase tracking-widest">
              Evento Especial
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1] mb-6">
            Celebração Jovem
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
              Dia do Rei
            </span>
          </h1>

          <p className="text-lg text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Um sábado inesquecível focado na juventude. Louvor vibrante, uma
            mensagem inspiradora e um grande almoço de convívio num espírito de
            alegria e gratidão.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <Calendar size={18} className="text-orange-400" />
              27 de Abril de 2026
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <Clock size={18} className="text-orange-400" />
              A partir das 10h00
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <MapPin size={18} className="text-orange-400" />
              IASD Roterdão
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <Users size={18} className="text-orange-400" />
              Aberto a todos
            </div>
          </div>

          <a
            href="#visitar"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]"
          >
            Como chegar
          </a>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
              Programa do Dia
            </h2>
            <p className="text-base text-slate-600">
              Um dia completo de adoração, comunhão e celebração.
            </p>
          </div>

          <div className="space-y-8">
            {schedule.map((item, i) => (
              <div
                key={item.time}
                className="flex gap-6 items-start"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-orange-50 border-2 border-orange-200 flex items-center justify-center text-orange-600">
                    <item.icon size={22} />
                  </div>
                  {i < schedule.length - 1 && (
                    <div className="w-0.5 h-16 bg-orange-100 mt-2" />
                  )}
                </div>
                <div className="pt-1">
                  <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest">
                    {item.time}
                  </span>
                  <h3 className="text-xl font-semibold text-slate-900 mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-orange-50 border-y border-orange-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mb-4">
            Traga a sua família e amigos!
          </h2>
          <p className="text-base text-slate-600 mb-8 leading-relaxed">
            Todos são bem-vindos. Não precisa de inscrição — basta aparecer e
            desfrutar de um dia especial em comunidade.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#visitar"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-sm"
            >
              <MapPin size={18} /> Ver localização
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-all shadow-sm"
            >
              <ArrowLeft size={18} /> Voltar ao início
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Verify the page renders**

Open `http://localhost:3000/kings-day` in the browser.
Expected: King's Day event page renders with hero, schedule timeline, and CTA section.

- [ ] **Step 3: Commit**

```bash
git add app/kings-day/page.tsx
git commit -m "feat: add King's Day event page with schedule and CTA"
```

---

### Task 16: Configure Remote Images + Build Verification

**Files:**
- Modify: `next.config.ts`

- [ ] **Step 1: Add Unsplash to remotePatterns**

Replace `next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 2: Run production build**

Run:
```bash
cd /Users/renatoferreira/dev/projects/adventistasrotterdam && npm run build
```
Expected: Build completes without errors

- [ ] **Step 3: Commit**

```bash
git add next.config.ts
git commit -m "feat: configure Unsplash remote images in next.config"
```

---

### Task 17: Clean Up Default Files

**Files:**
- Delete: `public/next.svg`
- Delete: `public/vercel.svg`
- Delete: `public/file.svg`
- Delete: `public/globe.svg`
- Delete: `public/window.svg`

- [ ] **Step 1: Remove default boilerplate assets**

```bash
rm -f public/next.svg public/vercel.svg public/file.svg public/globe.svg public/window.svg
```

- [ ] **Step 2: Verify build still passes**

```bash
npm run build
```
Expected: Build completes without errors

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: remove default Next.js boilerplate assets"
```
