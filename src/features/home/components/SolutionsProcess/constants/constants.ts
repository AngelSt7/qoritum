import type { SolutionProcess } from "../interfaces";
import compromiso_profesional from "@images/compromiso-profesional.webp"
import soluciones_a_medida from "@images/soluciones-a-medida.webp"
import acompañamiento_continuo from "@images/acompañamiento-continuo.webp"
import transparencia_commercial from "@images/transparencia-commercial.webp"

export const Items : SolutionProcess[] = [
  {
    title: "Compromiso Profesional",
    description: "Cumplimos cada entrega con rigor técnico y responsabilidad real. Documentamos, probamos y entregamos con estándares verificables.",
    image: compromiso_profesional,
  },
  {
    title: "Soluciones a medida",
    description: "Diseñamos arquitectura, flujos y sistemas adaptados a la operación real de tu negocio. Nada genérico, todo alineado a tus procesos y objetivos.",
    image: soluciones_a_medida,
  },
  {
    title: "Acompañamiento continuo",
    description: "Estás acompañado de principio a fin: diagnóstico, desarrollo y evolución. Reportes, comunicación directa y soporte garantizado en cada fase.",
    image: acompañamiento_continuo,
  },
  {
    title: "Transparencia comercial",
    description: "Presupuestos claros, métricas visibles y decisiones justificadas. Tu inversión se gestiona con la misma seriedad que un proyecto interno.",
    image: transparencia_commercial,
  },
];