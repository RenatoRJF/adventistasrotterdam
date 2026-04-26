import { BookOpen, Eye, Home, HeartHandshake, BookMarked, Users, ArrowRight } from "lucide-react";

const studies = [
  { icon: BookOpen, title: "Iniciantes na Fé", description: "Conceitos básicos sobre Deus, Jesus, a Salvação e como ler a Bíblia.", cta: "Inscrever-se", featured: false },
  { icon: Eye, title: "Profecias Bíblicas", description: "Um estudo profundo dos livros de Daniel e Apocalipse para os nossos dias.", cta: "Inscrever-se", featured: false },
  { icon: Home, title: "Família e Relacionamentos", description: "Princípios bíblicos para casamentos fortes e educação de filhos.", cta: "Inscrever-se", featured: false },
  { icon: HeartHandshake, title: "Esperança Viva", description: "Como encontrar paz mental e esperança em tempos de crise e ansiedade.", cta: "Inscrever-se", featured: false },
  { icon: BookMarked, title: "Crenças Adventistas", description: "Conheça as 28 crenças fundamentais da Comunidade Adventista do Sétimo Dia.", cta: "Inscrever-se", featured: false },
  { icon: Users, title: "Pequenos Grupos", description: "Junte-se a um grupo nas casas para oração e estudo comunitário.", cta: "Encontrar Grupo", featured: true },
];

export function BibleStudies() {
  return (
    <section id="estudos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">Descubra a Verdade.</h2>
          <p className="text-base text-slate-600">Oferecemos diversos cursos bíblicos gratuitos para todos os níveis. Estude online, em grupo ou no conforto de sua casa.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studies.map((study) => (
            <a key={study.title} href="#" className={`group block p-6 rounded-3xl border shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.15)] transition-all duration-300 ${study.featured ? "bg-blue-50/50 border-blue-100 hover:border-blue-200" : "bg-white border-slate-100 hover:border-blue-100"}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-colors ${study.featured ? "bg-blue-100 text-blue-600" : "bg-slate-50 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600"}`}>
                <study.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-slate-900 mb-2">{study.title}</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">{study.description}</p>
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
