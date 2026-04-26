import Image from "next/image";
import { CheckCheck } from "lucide-react";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-medium text-slate-500 mb-6 uppercase tracking-widest">A Nossa Identidade</div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">Um pedaço de casa em pleno coração da Holanda.</h2>
            <p className="text-base text-slate-600 mb-6 leading-relaxed">Somos uma comunidade Adventista do Sétimo Dia vibrante, unida pela língua portuguesa e pela nossa fé em Jesus Cristo. Seja você estudante, imigrante recente ou residente de longa data na Holanda, aqui você vai encontrar uma família espiritual.</p>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">Celebramos a alegria da salvação, estudamos profundamente as Escrituras e aguardamos com esperança o breve retorno de Cristo. Nossa cultura calorosa se mistura com o respeito e a reverência a Deus.</p>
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
            <div className="aspect-video rounded-3xl bg-slate-100 overflow-hidden relative border border-slate-200">
              <Image
                src="/images/church-members.jpeg"
                alt="Membros da comunidade Adventistas Rotterdam reunidos no espaço de culto"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
