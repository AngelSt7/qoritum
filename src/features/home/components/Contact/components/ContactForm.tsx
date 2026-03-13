import { resolvePath } from "../../../../shared/utils";
import InfoCard from "../../CallToAction/components/InfoCard";
import Form from "./Form";
import img_contacto from "@images/contacto.webp";

export default function ContactForm() {
  return (
    <section
      id="contacto"
      role="region"
      aria-labelledby="contacto-heading"
      className="bg-[#f0f1f5] px-[6vw] py-16 md:py-24"
    >
      <div className="grid grid-cols-2 gap-16 max-w-6xl mx-auto items-start max-md:grid-cols-1">

        <aside
          className="sticky top-24 flex flex-col gap-4 max-md:static"
          aria-label="Información de contacto"
        >
          <figure className="rounded-2xl overflow-hidden aspect-video shadow-lg">
            <img
              src={resolvePath(img_contacto)} 
              alt="Consultor de Qoritum listo para atender una llamada de consultoría IT"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="object-cover w-full h-full"
            />
          </figure>

          <InfoCard />
        </aside>

        <div className="p-4 md:p-10 rounded-2xl shadow-sm border border-zinc-200/50">
          <header>
            <h2
              id="contacto-heading"
              className="text-[clamp(1.6rem,2.5vw,2.2rem)] font-extrabold text-primary mb-4"
            >
              Comunícate{" "}
              <span className="text-orange-400">Con Nosotros</span>
            </h2>

            <p
              id="contacto-description"
              className="text-zinc-500 text-[0.95rem] leading-relaxed max-w-xl mb-8"
            >
              Envíanos un mensaje y nuestro equipo te responderá lo antes posible.
              Estamos aquí para ayudarte con cualquier consulta sobre nuestros
              servicios.
            </p>
          </header>

          <div >
            <Form />
          </div>
        </div>

      </div>
    </section>
  );
}