import { CheckCheck, Heart, ImageIcon } from "lucide-react";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-medium text-slate-500 mb-6 uppercase tracking-widest">A Nossa Identidade</div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">Um pedaço de casa em pleno coração da Holanda.</h2>
            <p className="text-base text-slate-600 mb-6 leading-relaxed">Somos uma comunidade Adventista do Sétimo Dia vibrante, unida pela língua portuguesa e pela nossa fé em Jesus Cristo. Quer seja estudante, emigrante recente ou residente de longa data na Holanda, aqui encontrará uma família espiritual.</p>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">Celebramos a alegria da salvação, estudamos profundamente as Escrituras e aguardamos com esperança o breve retorno de Cristo. A nossa cultura calorosa mistura-se com o respeito e reverência a Deus.</p>
            <ul className="space-y-4">
              {["Estudo aprofundado da Bíblia", "Comunhão e amizade genuína", "Adoração reverente e alegre"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-800">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><CheckCheck size={14} /></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-slate-100 overflow-hidden relative border border-slate-200">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-50 flex items-center justify-center"><ImageIcon className="text-slate-300" size={64} /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 max-w-[240px] backdrop-blur-md hidden md:block">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3"><Heart size={20} /></div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1 tracking-tight">Família na Fé</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Um ambiente seguro e acolhedor para todas as gerações crescerem em Cristo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
