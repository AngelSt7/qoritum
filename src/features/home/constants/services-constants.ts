import consultoria_itd from "@images/consultoría-itd.webp";
import desarrollo_e_integración from "@images/desarrollo-e-integración.webp";
import comunicación_digital from "@images/comunicación-digital.webp";
import ia_y_automatización from "@images/ia-y-automatización.webp";

export interface Service {
    badge: string;
    title: string;
    description: string;
    image: any;
    accent: string;
}

export const services : Service[] = [
  {
    badge: "Estrategia",
    title: "Consultoría ITD",
    description:
      "Diagnóstico digital, planificación de transformación, optimización de procesos y adopción de herramientas.",
    image: consultoria_itd,
    accent: "#f5a623",
  },
  {
    badge: "Ingeniería",
    title: "Desarrollo e Integración",
    description:
      "Sistemas web a medida, integraciones con servicios externos y arquitectura en la nube.",
    image: desarrollo_e_integración,
    accent: "#4f9cf9",
  },
  {
    badge: "Presencia",
    title: "Comunicación Digital",
    description:
      "Branding, redes sociales, landing pages y automatización de marketing.",
    image: comunicación_digital,
    accent: "#a78bfa",
  },
  {
    badge: "Innovación",
    title: "IA y Automatización",
    description:
      "Automatización de procesos, asistentes virtuales e integración de IA en flujos de trabajo.",
    image: ia_y_automatización,
    accent: "#34d399",
  },
];