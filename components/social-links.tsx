import { Music } from "lucide-react";
import { InstagramIcon, YoutubeIcon, FacebookIcon } from "./social-icons";

const links = [
  { icon: InstagramIcon, label: "Instagram", hoverBorder: "hover:border-blue-300", hoverText: "hover:text-blue-600" },
  { icon: YoutubeIcon, label: "YouTube", hoverBorder: "hover:border-red-300", hoverText: "hover:text-red-600" },
  { icon: FacebookIcon, label: "Facebook", hoverBorder: "hover:border-blue-300", hoverText: "hover:text-blue-600" },
  { icon: Music, label: "Spotify (Coro)", hoverBorder: "hover:border-emerald-300", hoverText: "hover:text-emerald-600" },
];

export function SocialLinks() {
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-4 md:gap-8">
        {links.map((link) => (
          <a key={link.label} href="#" className={`flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-slate-200 ${link.hoverBorder} hover:shadow-sm transition-all text-slate-700 ${link.hoverText} font-medium text-sm`}>
            <link.icon size={20} /> {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
