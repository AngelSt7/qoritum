import React from "react";
import { Facebook, Instagram, Linkedin, Music2 } from "lucide-react";
import { socialNetworks } from '../../shared/constants/socialNetworks';

type Social = {
  name: string;
  href: string;
  icon: React.ElementType;
};

const socials: Social[] = [
  {
    name: "TikTok",
    href: socialNetworks.TIKTOK,
    icon: Music2,
  },
  {
    name: "Instagram",
    href: socialNetworks.INSTAGRAM,
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: socialNetworks.LINKEDIN,
    icon: Linkedin,
  },
  {
    name: "Facebook",
    href: socialNetworks.FACEBOOK,
    icon: Facebook,
  },
];

export default function SocialNetworks() {
  return (
    <nav aria-label="Redes sociales de Qoritum">
      <ul className="flex items-center gap-2">
        {socials.map((social) => {
          const Icon = social.icon;

          return (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar ${social.name} de Qoritum`}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-[#f5a623] text-gray-500 hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5a623]"
              >
                <Icon size={15} />
                <span className="sr-only">{social.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}