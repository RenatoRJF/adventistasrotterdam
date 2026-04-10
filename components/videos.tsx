import { Play, Video } from "lucide-react";
import { YoutubeIcon } from "./social-icons";

const sideVideos = [
  { title: "Estudo de Escola Sabatina: O Grande Conflito", meta: "Série • 45 min" },
  { title: "Especial Dia do Rei - Coro Jovem", meta: "Música • 5 min" },
  { title: "Abertura de Sábado em Família", meta: "Devocional • 15 min" },
];

export function Videos() {
  return (
    <section id="videos" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">Mensagens &amp; Adoração</h2>
            <p className="text-slate-400 text-sm">Assista aos nossos cultos semanais e estudos especiais.</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors border border-white/10 backdrop-blur-md">
            <YoutubeIcon className="text-red-500" size={18} /> Visitar Canal
          </a>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 group cursor-pointer">
            <div className="relative aspect-video rounded-3xl bg-slate-800 overflow-hidden mb-4 border border-slate-700">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center bg-slate-800"><Video className="text-slate-600" size={64} /></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center z-20 group-hover:scale-110 group-hover:bg-blue-600/90 transition-all border border-white/30">
                <Play className="text-white ml-1" size={24} />
              </div>
              <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                <span className="px-2 py-1 rounded bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">Novo</span>
                <span className="px-2 py-1 rounded bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium">Culto Divino</span>
              </div>
            </div>
            <h3 className="text-xl font-medium tracking-tight group-hover:text-blue-400 transition-colors">A Esperança que não falha | Culto de Sábado</h3>
            <p className="text-xs text-slate-400 mt-2">Transmitido há 2 dias • 1:15:30</p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-6">
            {sideVideos.map((video) => (
              <div key={video.title} className="flex gap-4 group cursor-pointer">
                <div className="relative w-40 aspect-video rounded-xl bg-slate-800 overflow-hidden shrink-0 border border-slate-700">
                  <div className="absolute inset-0 flex items-center justify-center"><Play className="text-slate-500 group-hover:text-white transition-colors" size={20} /></div>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-sm font-medium line-clamp-2 leading-snug group-hover:text-blue-400 transition-colors">{video.title}</h4>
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
