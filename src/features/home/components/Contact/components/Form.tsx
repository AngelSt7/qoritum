import { useForm } from "react-hook-form";
import { useState } from "react";
import { Phone, Mail, User, MessageSquare } from "lucide-react";
import FormError from "./FormError";
interface ContactFormData {
  email: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  privacy: boolean;
}
export default function Form() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
    mode: "onChange" 
  });
  const onSubmit = async (data: ContactFormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };
  const getFieldClasses = (fieldName: keyof ContactFormData) => {
    const hasError = !!errors[fieldName];
    
    return `
      flex items-center gap-3 bg-white border-[1.5px] rounded-xl px-4 transition-all duration-200
      ${hasError 
        ? "border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.1)] focus-within:border-red-500" 
        : "border-zinc-200 focus-within:border-orange-400 focus-within:shadow-[0_0_0_3px_rgba(245,166,35,0.12)]"
      }
    `;
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-[0.85rem] font-semibold text-zinc-700">
          Dirección Email <span className="text-orange-400">*</span>
        </label>
        <div className={getFieldClasses("email")}>
          <Mail size={15} className={errors.email ? "text-red-400" : "text-zinc-400"} />
          <input
            id="email"
            type="email"
            placeholder="Ingresa tu Email"
            className="flex-1 border-none outline-none py-3 text-[0.92rem] bg-transparent"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Email inválido" }
            })}
          />
        </div>
        <FormError error={errors.email} id="email-error" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-[0.85rem] font-semibold text-zinc-700">
          Nombres Completos <span className="text-orange-400">*</span>
        </label>
        <div className={getFieldClasses("name")}>
          <User size={15} className={errors.name ? "text-red-400" : "text-zinc-400"} />
          <input
            id="name"
            placeholder="Tu Nombre"
            className="flex-1 border-none outline-none py-3 text-[0.92rem] bg-transparent"
            {...register("name", { required: "El nombre es obligatorio" })}
          />
        </div>
        <FormError error={errors.name} id="name-error" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="text-[0.85rem] font-semibold text-zinc-700">
          Número de teléfono <span className="text-orange-400">*</span>
        </label>
        <div className={getFieldClasses("phone")}>
          <Phone size={15} className={errors.phone ? "text-red-400" : "text-zinc-400"} />
          <input
            id="phone"
            type="tel"
            placeholder="912345678"
            className="flex-1 border-none outline-none py-3 text-[0.92rem] bg-transparent"
            {...register("phone", {
              required: "El teléfono es obligatorio",
              pattern: { value: /^9\d{8}$/, message: "Ingresa un teléfono válido" }
            })}
          />
        </div>
        <FormError error={errors.phone} id="phone-error" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="subject" className="text-[0.85rem] font-semibold text-zinc-700">
          Asunto del mensaje <span className="text-orange-400">*</span>
        </label>
        <div className={getFieldClasses("subject")}>
          <MessageSquare size={15} className={errors.subject ? "text-red-400" : "text-zinc-400"} />
          <input
            id="subject"
            placeholder="Asunto del mensaje"
            className="flex-1 border-none outline-none py-3 text-[0.92rem] bg-transparent"
            {...register("subject", { required: "El asunto es obligatorio" })}
          />
        </div>
        <FormError error={errors.subject} id="subject-error" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="text-[0.85rem] font-semibold text-zinc-700">
          Mensaje <span className="text-orange-400">*</span>
        </label>
        <div className={getFieldClasses("message")}>
          <textarea
            id="message"
            rows={4}
            placeholder="Describe de qué podemos ayudarte..."
            className="flex-1 border-none outline-none py-3 text-[0.92rem] resize-none bg-transparent"
            {...register("message", { required: "El mensaje es obligatorio" })}
          />
        </div>
        <FormError error={errors.message} id="message-error" />
      </div>
      <div className="flex flex-col gap-1 mt-2">
        <label className="flex items-start gap-2 text-[0.82rem] text-zinc-500 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 accent-orange-400 h-4 w-4"
            {...register("privacy", { required: "Debes aceptar las políticas" })}
          />
          <span>
            Acepto las <a href="/politicas-de-privacidad" className="text-orange-400 underline">políticas de privacidad</a>
          </span>
        </label>
        <FormError error={errors.privacy} id="privacy-error" />
      </div>
      <button
        type="submit"
        disabled={isSubmitting || submitted}
        className={`w-full py-3.5 rounded-xl font-bold text-[0.95rem] text-white transition-all duration-300 mt-2 disabled:opacity-60 ${
          submitted
            ? "bg-green-500 hover:bg-green-500"
            : "bg-[#fe9927] hover:bg-[#e68a23]"
        }`}
      >
        {submitted ? "✓ Mensaje enviado" : isSubmitting ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
}