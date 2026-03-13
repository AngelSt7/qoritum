import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { ServicesData } from "../constants";
import { useServicesCarousel } from "../hooks";
import { resolvePath } from "../../../../shared/utils";

export default function ServicesCarousel() {
  const { current, maxIndex, trackRef, x, GAP, cardWidth, snapTo, onDragEnd } = useServicesCarousel(ServicesData.length);

  return (
    <section
      id="servicios-carrousel"
      className="bg-[#fafafa] px-[6vw] py-16 md:py-28 overflow-hidden max-sm:px-4 max-sm:py-16"
    >
      <div className="text-center mb-14 max-sm:mb-8">
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-primary tracking-[-0.02em] m-0">
          Nuestros <span className="text-accent">Servicios</span>
        </h2>

        <p className="text-zinc-600 text-[1rem] mt-3 max-w-xl mx-auto">
          Ofrecemos una amplia gama de servicios para ayudarte a alcanzar tus objetivos digitales. Descubre cómo podemos impulsar tu presencia en línea.
        </p>
      </div>

      <div ref={trackRef} className="overflow-hidden">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          style={{ x, gap: GAP }}
          drag="x"
          dragConstraints={{ left: -(maxIndex * (cardWidth + GAP)), right: 0 }}
          dragElastic={0.08}
          onDragEnd={onDragEnd}
        >
          {ServicesData.map((s, i) => (
            <motion.article
              key={i}
              className="relative flex-none rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
              style={{ width: cardWidth, height: "clamp(360px, 55vw, 420px)" }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <img
                src={resolvePath(s.image)}
                alt={s.title}
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/5" />
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: s.accent }} />
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-2"
                initial={{ y: 6, opacity: 0.85 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-white text-[1.1rem] font-bold tracking-[-0.01em] m-0 drop-shadow-md">
                  {s.title}
                </h3>
                <p className="text-white/90 text-[0.82rem] leading-[1.6] m-0 drop-shadow-sm">
                  {s.description}
                </p>
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-1 text-[0.82rem] font-semibold mt-1 no-underline"
                  style={{ color: s.accent }}
                  onClick={e => e.stopPropagation()}
                >
                  Saber más →
                </a>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => snapTo(current - 1)}
          disabled={current === 0}
          className="w-10 h-10 rounded-full border-[1.5px] border-zinc-200 bg-white flex items-center justify-center
                     text-zinc-700 transition-all duration-200 hover:bg-orange-400 hover:border-orange-400 hover:text-white
                     disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => snapTo(current + 1)}
          disabled={current >= maxIndex}
          className="w-10 h-10 rounded-full border-[1.5px] border-zinc-200 bg-white flex items-center justify-center
                     text-zinc-700 transition-all duration-200 hover:bg-orange-400 hover:border-orange-400 hover:text-white
                     disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}