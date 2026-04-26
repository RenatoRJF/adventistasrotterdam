import { ShieldCheck } from "lucide-react";

export function DutchUnion() {
  return (
    <section className="py-12 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-4">Parte integrante de</p>
        <a href="#" className="group flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-slate-50 transition-colors">
          <ShieldCheck className="text-slate-300 group-hover:text-blue-600 transition-colors" size={28} />
          <div className="text-left">
            <h5 className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">Kerkgenootschap der Zevende-dags Adventisten</h5>
            <p className="text-xs text-slate-500">União Holandesa da Comunidade Adventista do Sétimo Dia</p>
          </div>
        </a>
      </div>
    </section>
  );
}
