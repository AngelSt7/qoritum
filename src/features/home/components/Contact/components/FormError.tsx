import type { FieldError } from "react-hook-form";

interface FormErrorProps {
  error?: FieldError;
  id: string;
}

export default function FormError({ error, id }: FormErrorProps) {
  if (!error) return null;

  return (
    <span
      id={id}
      role="alert"
      aria-live="assertive"
      className="text-[0.78rem] text-red-500 font-medium"
    >
      {error.message}
    </span>
  );
}