import type { ServicesCarrousel } from "../interfaces";
import consultoria_itd from "@images/consultoría-itd.webp"
import desarrollo_e_integracion from "@images/desarrollo-e-integración.webp"
import comunicacion_digital from "@images/comunicación-digital.webp"
import ia_y_automatizacion from "@images/ia-y-automatización.webp"

export const ServicesData : ServicesCarrousel[] = [
  {
    title: "Consultoría ITD",
    description: "Diagnóstico digital, planificación de transformación y adopción de herramientas.",
    image: consultoria_itd,
    accent: "#f5a623",
  },
  {
    title: "Desarrollo e Integración",
    description: "Sistemas web a medida, integraciones externas y arquitectura en la nube.",
    image: desarrollo_e_integracion,
    accent: "#3b82f6",
  },
  {
    title: "Comunicación Digital",
    description: "Branding, redes sociales, landing pages y automatización de marketing.",
    image: comunicacion_digital,
    accent: "#10b981",
  },
  {
    title: "IA y Automatización",
    description: "Automatización de procesos, asistentes virtuales e IA en flujos de trabajo.",
    image: ia_y_automatizacion,
    accent: "#8b5cf6",
  },
];