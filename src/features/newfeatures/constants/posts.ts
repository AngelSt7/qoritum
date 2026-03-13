import type { Post } from "../interfaces";
import og_digitlaizacion from "@images/og_digitalizacion-para-pymes-sin-grandes-inversiones.png"
import og_errores from "@images/og_errores-gestionar-empresa-hojas-de-calculo.png"
import og_productividad from "@images/og_productividad-equipo-sin-trabajar-mas-horas.png"

export const PostData : Post[] = [
  {
    title: "Cómo mejorar la productividad de tu equipo sin trabajar más horas",
    description:
      "La productividad no depende de trabajar más, sino de trabajar mejor. Este artículo explica cómo organizar procesos, automatizar lo repetitivo, integrar herramientas y fortalecer la cultura del equipo para lograr más resultados sin aumentar la jornada laboral.",
    date: "Dec 3, 2025",
    image: og_digitlaizacion,
    link: "/novedades/productividad-equipo-sin-trabajar-mas-horas",
    slug: "productividad-equipo-sin-trabajar-mas-horas",
  },
  {
    title: "Los 5 errores más comunes al gestionar tu empresa con hojas de cálculo",
    description:
      "Las hojas de cálculo pueden parecer una solución práctica para gestionar un negocio, pero cuando la empresa crece, estos archivos se convierten en una fuente de errores, duplicación de tareas y pérdida de tiempo. Este artículo revela los cinco errores más frecuentes y cómo dar el salto hacia una gestión más moderna sin grandes inversiones.",
    date: "Nov 26, 2025",
    image: og_errores,
    link: "/novedades/errores-gestionar-empresa-hojas-de-calculo",
    slug: "errores-gestionar-empresa-hojas-de-calculo",
  },
  {
    title:
      "La digitalización para pymes: cómo transformar tu negocio sin grandes inversiones",
    description:
      "La transformación digital ya no es exclusiva de las grandes empresas. Hoy, cualquier microempresa o profesional independiente puede optimizar su gestión, automatizar tareas y mejorar resultados usando herramientas accesibles y estratégicas, sin gastar grandes sumas de dinero.",
    date: "Nov 19, 2025",
    image: og_productividad,
    link: "/novedades/digitalizacion-para-pymes-sin-grandes-inversiones",
    slug: "digitalizacion-para-pymes-sin-grandes-inversiones",
  },
];