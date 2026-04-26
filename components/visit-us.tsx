import { MapPin, Bus, Route, Map } from "lucide-react";

export function VisitUs() {
  return (
    <section id="visitar" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6">Venha adorar conosco.</h2>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">Nossas portas estão abertas para todos. Se você está visitando Rotterdam ou mora na região, adoraríamos te receber neste sábado. O ambiente é acolhedor, a mensagem é bíblica e o café no final é garantido.</p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="mt-1 text-blue-600"><MapPin size={24} /></div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">Local de Culto</h4>
                  <p className="text-sm text-slate-600">Comunidade Adventista do Sétimo Dia<br />Proveniersstraat 52B<br />3033 CL Rotterdam, Holanda</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 text-blue-600"><Bus size={24} /></div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">Como chegar</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">No bairro de Provenierswijk, a poucos minutos a pé da Estação Central de Rotterdam. Há estacionamento pago nas ruas adjacentes (gratuito após as 18h) e garagens próximas.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://www.google.com/maps/dir/?api=1&destination=Proveniersstraat+52B%2C+3033+CL+Rotterdam" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm"><Route size={18} /> Obter Direções</a>
              <a href="https://www.google.com/maps/search/?api=1&query=Proveniersstraat+52B%2C+3033+CL+Rotterdam" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm"><Map size={18} /> Abrir no Google Maps</a>
            </div>
          </div>
          <div className="relative w-full aspect-square md:aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
            <iframe src="https://www.google.com/maps?q=Proveniersstraat+52B%2C+3033+CL+Rotterdam&output=embed" className="absolute inset-0 w-full h-full border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização — Proveniersstraat 52B, Rotterdam" />
          </div>
        </div>
      </div>
    </section>
  );
}
