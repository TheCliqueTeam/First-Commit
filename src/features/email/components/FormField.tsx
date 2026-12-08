import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  children: ReactNode;
}

export default function FormField({ id, label, children }: FormFieldProps) {
  return (
    <div className="compose__field">
      <label className="compose__label" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
}
