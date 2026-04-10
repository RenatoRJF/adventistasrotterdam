import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, Crown } from "lucide-react";

export function EventBanner() {
  return (
    <section id="evento-especial" className="max-w-7xl mx-auto px-6 mb-24">
      <div className="relative w-full rounded-3xl overflow-hidden shadow-sm border border-slate-200 group">
        <div className="absolute inset-0 bg-slate-900">
          <Image src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop" alt="Evento Especial" fill className="object-cover opacity-50 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 ease-out" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent" />
        </div>

        <div className="relative z-10 p-8 md:p-12 lg:p-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 backdrop-blur-md mb-6">
            <Crown className="text-orange-400" size={16} />
            <span className="text-xs font-medium text-orange-300 uppercase tracking-widest">Especial Dia do Rei</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-4">Celebração Jovem e Convívio</h2>
          <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl">
            Junte-se à nossa comunidade para um sábado inesquecível focado na juventude. Louvor vibrante, uma mensagem inspiradora e um grande almoço de convívio num espírito de alegria.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
              <Calendar size={18} className="text-orange-400" />27 de Abril, às 10h00
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-500" />
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
              <Users size={18} className="text-orange-400" />Aberto a todos
            </div>
          </div>

          <Link href="/kings-day" className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]">
            Saber mais sobre o evento
          </Link>
        </div>
      </div>
    </section>
  );
}
