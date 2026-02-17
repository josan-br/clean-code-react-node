import type { ReactNode } from "react";

interface InputProps {
  label?: string;
  leftIcon?: ReactNode;
  icon?: ReactNode;
  errorMessage?: string;
}

export function Input({
  label,
  icon = null,
  leftIcon = null,
  errorMessage,
}: InputProps) {
  return (
    <div>
      {label && <label>{label}</label>}

      {leftIcon}

      <input type="text" />

      {icon}

      {errorMessage && <p>{errorMessage}</p>}
    </div>
  );
}
