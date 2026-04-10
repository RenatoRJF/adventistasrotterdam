import { MapPin, Globe, Calendar } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
      <div className="glass-blob w-[500px] h-[500px] bg-blue-100/50 rounded-full top-0 left-[-10%]" />
      <div className="glass-blob w-[600px] h-[600px] bg-indigo-50/40 rounded-full bottom-[-10%] right-[-10%]" style={{ animationDelay: "-5s" }} />
      <div className="glass-blob w-[400px] h-[400px] bg-sky-100/40 rounded-full top-[20%] right-[20%]" style={{ animationDelay: "-10s" }} />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-blue-100 backdrop-blur-sm shadow-sm mb-8">
          <span className="text-xs font-medium text-blue-800 uppercase tracking-widest">Bem-vindo à Família</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-900 leading-[1.1] mb-6">
          Uma comunidade de{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">fé e esperança</span>{" "}
          em Roterdão.
        </h1>

        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl font-normal leading-relaxed">
          Bem-vindo à Igreja Adventista do Sétimo Dia de língua portuguesa. Um lugar para estudar a Bíblia, encontrar amizade verdadeira e celebrar juntos.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-14">
          <a href="#visitar" className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]">
            Visite-nos este Sábado
          </a>
          <a href="#estudos" className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-all shadow-sm">
            Começar Estudo Bíblico
          </a>
        </div>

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
