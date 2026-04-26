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
  title: "Dia do Rei — Celebração Jovem | Adventistas Rotterdam",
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
            <span className="text-sm font-medium text-orange-300 uppercase tracking-widest">Evento Especial</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1] mb-6">
            Celebração Jovem<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Dia do Rei</span>
          </h1>

          <p className="text-lg text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Um sábado inesquecível focado na juventude. Louvor vibrante, uma mensagem inspiradora e um grande almoço de convívio num espírito de alegria e gratidão.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <Calendar size={18} className="text-orange-400" />27 de Abril de 2026
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <Clock size={18} className="text-orange-400" />A partir das 10h00
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <MapPin size={18} className="text-orange-400" />Adventistas Rotterdam
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-5 py-2.5 rounded-lg backdrop-blur-sm border border-white/10">
              <Users size={18} className="text-orange-400" />Aberto a todos
            </div>
          </div>

          <Link href="/#visitar" className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]">
            Como chegar
          </Link>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">Programa do Dia</h2>
            <p className="text-base text-slate-600">Um dia completo de adoração, comunhão e celebração.</p>
          </div>
          <div className="space-y-8">
            {schedule.map((item, i) => (
              <div key={item.time} className="flex gap-6 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-orange-50 border-2 border-orange-200 flex items-center justify-center text-orange-600">
                    <item.icon size={22} />
                  </div>
                  {i < schedule.length - 1 && <div className="w-0.5 h-16 bg-orange-100 mt-2" />}
                </div>
                <div className="pt-1">
                  <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest">{item.time}</span>
                  <h3 className="text-xl font-semibold text-slate-900 mt-1 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-orange-50 border-y border-orange-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mb-4">Traga sua família e amigos!</h2>
          <p className="text-base text-slate-600 mb-8 leading-relaxed">Todos são bem-vindos. Não precisa de inscrição — basta aparecer e desfrutar de um dia especial em comunidade.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/#visitar" className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-sm">
              <MapPin size={18} /> Ver localização
            </Link>
            <Link href="/" className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-all shadow-sm">
              <ArrowLeft size={18} /> Voltar ao início
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
