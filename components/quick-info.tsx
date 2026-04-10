import { Clock, MapPin, User, Info } from "lucide-react";

const cards = [
  { icon: Clock, title: "Horário dos Cultos", line1: "Sábado 10:00 - Escola Sabatina", line2: "Sábado 11:15 - Culto Divino" },
  { icon: MapPin, title: "Morada", line1: "Rotterdam Centrum", line2Link: { text: "Ver no mapa", href: "#visitar" } },
  { icon: User, title: "Falar com o Pastor", line1: "Aconselhamento e Oração", line2Link: { text: "Contactar", href: "#pastor" } },
  { icon: Info, title: "Primeira Visita?", line1: "Será muito bem-vindo!", line2: "Saiba o que esperar." },
] as const;

export function QuickInfo() {
  return (
    <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20 mb-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.title} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <card.icon className="text-blue-600" size={20} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">{card.title}</h3>
              <p className="text-xs text-slate-500">
                {card.line1}<br />
                {"line2Link" in card && card.line2Link ? (
                  <a href={card.line2Link.href} className="text-blue-600 hover:underline">{card.line2Link.text}</a>
                ) : ("line2" in card && card.line2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
