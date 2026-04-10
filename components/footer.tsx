import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { InstagramIcon, YoutubeIcon, FacebookIcon } from "./social-icons";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 text-white">
              <span className="text-xl font-semibold tracking-[0.2em]">IASD</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            </Link>
            <p className="text-sm leading-relaxed mb-6">Uma comunidade de língua portuguesa em Roterdão, dedicada a amar a Deus, amar as pessoas e preparar o mundo para o breve retorno de Jesus Cristo.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Instagram"><InstagramIcon size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="YouTube"><YoutubeIcon size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Facebook"><FacebookIcon size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><Link href="/#inicio" className="text-sm hover:text-white transition-colors">Início</Link></li>
              <li><Link href="/#sobre" className="text-sm hover:text-white transition-colors">Sobre a Igreja</Link></li>
              <li><Link href="/#estudos" className="text-sm hover:text-white transition-colors">Estudos Bíblicos</Link></li>
              <li><Link href="/#videos" className="text-sm hover:text-white transition-colors">Sermões online</Link></li>
              <li><Link href="/#visitar" className="text-sm hover:text-white transition-colors">Planear uma visita</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">Ministérios</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm hover:text-white transition-colors">Escola Sabatina</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Ministério Jovem (JA)</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Desbravadores</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Ministério da Mulher</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Ação Solidária Adventista</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-tight">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-blue-500 shrink-0" size={18} />
                <span className="text-sm">Rua Exemplo<br />3011 AA, Roterdão<br />Holanda</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-500 shrink-0" size={18} />
                <a href="mailto:info@iasdroterdao.nl" className="text-sm hover:text-white transition-colors">info@iasdroterdao.nl</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-blue-500 shrink-0" size={18} />
                <span className="text-sm">+31 6 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} Igreja Adventista do Sétimo Dia - Roterdão (Língua Portuguesa). Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">Adventist.org</a>
            <span className="text-slate-800">&bull;</span>
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">Adventist.nl</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
