import { MapPin, Bus, Route, Map } from "lucide-react";

export function VisitUs() {
  return (
    <section id="visitar" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6">Venha adorar connosco.</h2>
            <p className="text-base text-slate-600 mb-8 leading-relaxed">As nossas portas estão abertas para todos. Se está de visita a Roterdão ou mora na região, adoraríamos recebê-lo este Sábado. O ambiente é acolhedor, a mensagem é bíblica e o café no final é garantido.</p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="mt-1 text-blue-600"><MapPin size={24} /></div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">Local de Culto</h4>
                  <p className="text-sm text-slate-600">Igreja Adventista do Sétimo Dia<br />Rotterdam Centrum<br />Rua Exemplo, 123, 3011 AA, Roterdão</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 text-blue-600"><Bus size={24} /></div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">Como chegar</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">A 5 minutos a pé da Estação Central de Roterdão. Há estacionamento pago nas ruas adjacentes (gratuito após as 18h) e garagens próximas.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm"><Route size={18} /> Obter Direções</a>
              <a href="#" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm"><Map size={18} /> Abrir no Google Maps</a>
            </div>
          </div>
          <div className="relative w-full aspect-square md:aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2460.7!2d4.4777!3d51.9244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUm90dGVyZGFt!5e0!3m2!1sen!2snl!4v1" className="absolute inset-0 w-full h-full border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização IASD Roterdão" />
          </div>
        </div>
      </div>
    </section>
  );
}
