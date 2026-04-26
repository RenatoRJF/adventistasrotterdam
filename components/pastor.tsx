import { Phone, UserCircle } from "lucide-react";

export function Pastor() {
  return (
    <section id="pastor" className="py-24 bg-blue-50/40">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-blue-100/50 flex flex-col md:flex-row gap-10 items-center md:items-start relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-[100px] -z-10" />
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl bg-slate-100 shrink-0 border border-slate-200 shadow-inner flex items-center justify-center overflow-hidden">
            <UserCircle className="text-slate-300" size={64} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs font-medium text-blue-600 mb-2 uppercase tracking-widest">Liderança Espiritual</div>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900 mb-1">Pr. Vinícius Rodrigues</h3>
            <p className="text-sm text-slate-500 mb-6">Pastor Titular da Comunidade</p>
            <div className="pl-4 border-l-2 border-blue-200 mb-6">
              <p className="text-base text-slate-700 italic font-medium leading-relaxed">&ldquo;Nossa missão é preparar um povo para o retorno de Jesus, refletindo o Seu amor em nossa comunidade em Rotterdam.&rdquo;</p>
            </div>
            <p className="text-sm text-slate-600 mb-8 leading-relaxed max-w-lg">Com anos de experiência no ministério pastoral, o pastor se dedica ao aconselhamento familiar, ao estudo aprofundado das profecias e a guiar a comunidade em uma caminhada de fé sincera.</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a href="https://wa.me/31617677958" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-medium transition-colors border border-emerald-100"><Phone size={16} /> WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
