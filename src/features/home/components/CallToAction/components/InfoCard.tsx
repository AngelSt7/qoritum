import { Mail, MapPin, Phone } from "lucide-react";
import { socialNetworks } from "src/features/shared/constants";

export default function InfoCard() {

  const infoCards = [
    {
      icon: <MapPin size={16} aria-hidden="true" />,
      label: "Encuéntranos",
      value: "Lima, Perú",
      href: socialNetworks.LOCATION,
      aria: "Ver ubicación de nuestra empresa en Google Maps",
    },
    {
      icon: <Phone size={16} aria-hidden="true" />,
      label: "Teléfono",
      value: "+51 924 001 129",
      href: socialNetworks.WHATSAPP,
      aria: "Contactar por WhatsApp al número +51 924 001 129",
    },
    {
      icon: <Mail size={16} aria-hidden="true" />,
      label: "Escríbenos",
      value: "contacto@qoritum.com",
      href: socialNetworks.EMAIL,
      aria: "Enviar correo electrónico a contacto@qoritum.com",
    },
  ];

  return (
    <address
      className="not-italic"
      aria-label="Información de contacto"
    >
      <ul className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">

        {infoCards.map((info) => (
          <li key={info.label}>
            <a
              href={info.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={info.aria}
              className="bg-white rounded-2xl p-4 flex items-center gap-3 border border-zinc-100 hover:border-orange-200 hover:shadow-sm transition-all duration-200 no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span className="text-orange-400 shrink-0">
                {info.icon}
              </span>

              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[0.68rem] font-bold text-orange-400 uppercase tracking-[0.06em]">
                  {info.label}
                </span>

                <span className="text-[0.78rem] font-medium text-zinc-700 truncate">
                  {info.value}
                </span>
              </div>

            </a>
          </li>
        ))}

      </ul>
    </address>
  );
}