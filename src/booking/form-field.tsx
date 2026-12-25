import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  help?: string;
  className?: string;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  help,
  className = "",
  children,
}: FormFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {help && (
        <p id={`${id}-help`} className="text-help text-smoke">
          {help}
        </p>
      )}
    </div>
  );
}
