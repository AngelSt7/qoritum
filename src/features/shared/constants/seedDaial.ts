import { Instagram, Linkedin, Facebook, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { socialNetworks } from "./socialNetworks";


export const RADIUS = 150;
export const VERTICAL_GAP = 85;

export const actions = [
  { icon: FaWhatsapp, label: "WhatsApp", color: "#25D366", angle: -90, href: socialNetworks.WHATSAPP },
  { icon: Instagram, label: "Instagram", color: "#E1306C", angle: -120, href: socialNetworks.INSTAGRAM },
  { icon: Linkedin, label: "LinkedIn", color: "#0A66C2", angle: -150, href: socialNetworks.LINKEDIN },
  { icon: Facebook, label: "Facebook", color: "#1877F2", angle: -180, href: socialNetworks.FACEBOOK },
];

export const idleIcons = [
  { icon: FaWhatsapp, color: "#25D366" },
  { icon: Phone, color: "#1a1f2e" },
  { icon: Instagram, color: "#E1306C" },
  { icon: Linkedin, color: "#0A66C2" },
  { icon: Facebook, color: "#1877F2" },
];