import { Camera, ArrowLeft, ArrowRight } from "lucide-react";
import { InstagramIcon } from "./social-icons";

const posts = [
  { bg: "bg-slate-200", caption: "Sábado abençoado com a nossa juventude!", time: "Há 1 dia" },
  { bg: "bg-blue-100/80", caption: "Momentos especiais do nosso retiro espiritual de outono.", time: "Há 3 dias" },
  { bg: "bg-slate-300", caption: "Ação comunitária: distribuindo amor e esperança pela cidade.", time: "Há 1 semana" },
  { bg: "bg-sky-50", caption: "O nosso coro infantil a preparar-se para o grande dia!", time: "Há 2 semanas" },
  { bg: "bg-slate-200", caption: "Batismo de primavera. Vidas transformadas pela graça de Deus.", time: "Há 3 semanas" },
  { bg: "bg-blue-50", caption: "Estudo bíblico em pequenos grupos. Junte-se a nós!", time: "Há 1 mês" },
];

export function InstagramFeed() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Camera className="text-blue-600 mb-4 mx-auto" size={32} />
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mb-2">Comunidade em Ação</h2>
          <p className="text-sm text-slate-500">Acompanhe o nosso dia a dia no Instagram{" "}<a href="#" className="text-blue-600 font-medium hover:underline">@iasd.roterdao</a></p>
        </div>
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 -mx-6 px-6 md:mx-0 md:px-0">
          {posts.map((post) => (
            <a key={post.caption} href="#" className="snap-start shrink-0 w-[260px] md:w-[300px] aspect-[3/4] relative rounded-3xl overflow-hidden block group shadow-sm border border-slate-100">
              <div className={`absolute inset-0 ${post.bg}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <InstagramIcon className="text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 drop-shadow-md" size={48} />
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-sm font-medium line-clamp-2 leading-snug">{post.caption}</p>
                <p className="text-xs text-white/70 mt-2">{post.time}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-4 text-slate-400 md:hidden">
          <ArrowLeft size={16} />
          <span className="text-xs font-medium uppercase tracking-wider">Deslize para ver mais</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </section>
  );
}
