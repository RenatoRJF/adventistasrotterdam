import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "./social-icons";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 text-white">
              <span className="text-lg font-semibold tracking-tight">Adventistas Rotterdam</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
            </Link>
            <p className="text-sm leading-relaxed mb-6">Uma comunidade de língua portuguesa em Rotterdam, dedicada a amar a Deus, amar as pessoas e preparar o mundo para o breve retorno de Jesus Cristo.</p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/adventistasrotterdam/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Instagram"><InstagramIcon size={20} /></a>
              <a href="https://www.facebook.com/AdventistasRotterdam/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Facebook"><FacebookIcon size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><Link href="/#inicio" className="text-sm hover:text-white transition-colors">Início</Link></li>
              <li><Link href="/#sobre" className="text-sm hover:text-white transition-colors">Sobre a Comunidade</Link></li>
              <li><Link href="/#visitar" className="text-sm hover:text-white transition-colors">Planejar uma visita</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-blue-500 shrink-0" size={18} />
                <span className="text-sm">Proveniersstraat 52B<br />3033 CL Rotterdam<br />Holanda</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-500 shrink-0" size={18} />
                <a href="mailto:iasd.rotterdam@gmail.com" className="text-sm hover:text-white transition-colors">iasd.rotterdam@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-blue-500 shrink-0" size={18} />
                <span className="text-sm">+31 6 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} Comunidade Adventista do Sétimo Dia - Rotterdam (Língua Portuguesa). Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
