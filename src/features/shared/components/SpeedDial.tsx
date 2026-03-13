import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useSpeedDial } from "../hooks";
import { actions, idleIcons, RADIUS, VERTICAL_GAP } from "../constants";

export default function SpeedDial() {

  const { open, idleIndex, isMobile, toggle } = useSpeedDial(actions.length, idleIcons.length);

  const getContainerPosition = (index: number, angleDeg: number) => {
    if (isMobile) return { x: 0, y: -(index + 1) * VERTICAL_GAP };
    const rad = (angleDeg * Math.PI) / 180;
    return { x: Math.cos(rad) * RADIUS, y: Math.sin(rad) * RADIUS };
  };

  const IdleIcon = idleIcons[idleIndex].icon;
  const idleBg = idleIcons[idleIndex].color;

  return (
    <nav
      className="fixed bottom-6 right-6 z-10"
      aria-label="Menú de contacto y redes sociales"
    >
      <div className="relative w-14 h-14 flex items-center justify-center">
        <AnimatePresence>
          {open &&
            actions.map((action, i) => {
              const { x, y } = getContainerPosition(i, action.angle);
              return (
                <motion.div
                  key={action.label}
                  className="absolute flex flex-col items-center gap-1.5"
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                  animate={{ opacity: 1, x, y, scale: 1 }}
                  exit={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24, delay: i * 0.05 }}
                >
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg relative z-10 hover:scale-110 transition-transform"
                    style={{ backgroundColor: action.color }}
                    aria-label={`Visitar nuestro ${action.label}`}
                    title={action.label}
                  >
                    <action.icon size={18} color="white" strokeWidth={2} />
                  </a>

                  <motion.span
                    initial={{ opacity: 0, y: isMobile ? -5 : 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-[10px] font-bold text-zinc-700 whitespace-nowrap bg-zinc-50 px-2.5 py-1 rounded-md shadow-md border border-zinc-100 ${isMobile ? 'static mt-1' : 'absolute top-12'}`}
                  >
                    {action.label}
                  </motion.span>
                </motion.div>
              );
            })}
        </AnimatePresence>

        <button
          onClick={toggle}
          aria-expanded={open}
          aria-haspopup="true"
          aria-label={open ? "Cerrar menú de contacto" : "Abrir menú de contacto"}
          className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center shadow-xl overflow-hidden transition-colors"
          style={{ backgroundColor: open ? "#1a1f2e" : idleBg }}
        >
          <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <X size={22} color="white" strokeWidth={2.5} />
                </motion.div>
              ) : (
                <motion.div key={idleIndex} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                  <IdleIcon size={22} color="white" strokeWidth={2} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </button>
      </div>
    </nav>
  );
}