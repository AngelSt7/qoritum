import { useHero } from "../hooks";
import { motion, AnimatePresence } from "framer-motion";
import { resolvePath } from "../../../../shared/utils";
import imagen_main from "@images/main-logo.webp";


export default function Hero() {
  const { canvasRef, typedHtml, showCursor, showSubtitle, showCta } = useHero();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      style={{ height: "calc(100vh - 6rem)" }}
      className="relative flex flex-col items-center justify-center gap-6 md:gap-10 overflow-hidden px-6"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      <header className="relative z-10 text-center w-full max-w-6xl px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: showCta ? 1 : 0, y: showCta ? 0 : -20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >

          <div className=" rounded-xl overflow-hidden">
            <img
              className="h-6 md:h-12"
              loading="lazy"
              src={resolvePath(imagen_main)}
              alt={"Logo Qoritum"}
              draggable="false"
            />
          </div>

        </motion.div>

        <h1
          id="hero-title"
          className="text-[clamp(2.6rem,10vw,5.5rem)] font-extrabold leading-[1.1] text-primary w-full sm:max-w-none wrap-break-word"
        >
          <span
            aria-live="polite"
            dangerouslySetInnerHTML={{ __html: typedHtml }}
          />
          <AnimatePresence>
            {showCursor && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-hidden="true"
                className="inline-block w-0.75 bg-[#f5a623] ml-1 align-middle rounded-sm"
                style={{
                  height: "0.85em",
                  animation: "blink 1s step-end infinite",
                }}
              />
            )}
          </AnimatePresence>
        </h1>
      </header>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showSubtitle ? 1 : 0, y: showSubtitle ? 0 : 20 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="e text-base sm:text-lg md:text-xl text-zinc-600 text-center max-w-sm md:max-w-lg relative z-10"
      >
        Diseñamos soluciones digitales ajustadas a las necesidades de tu negocio.
      </motion.p>

      <motion.nav
        aria-label="Acciones principales"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: showCta ? 1 : 0, y: showCta ? 0 : 15 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row gap-3 sm:gap-4 relative z-10 w-full sm:w-auto"
      >
        <a
          href="#servicios-carrousel"
          className="px-6 sm:px-8 py-3 sm:py-4 rounded-full border border-gray-300 text-sm sm:text-base font-medium bg-[#f8f8fb] hover:bg-[#f0f1f5] transition-all text-center
                     focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f5a623]"
        >
          Ver nuestros servicios
        </a>
        <a
          href="#contacto"
          className="btn-fill rounded-full px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-center
                     focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f5a623]"
          aria-label="Solicitar una consulta para tu proyecto digital"
        >
          Solicita tu consulta →
        </a>
      </motion.nav>
    </section>
  );
}