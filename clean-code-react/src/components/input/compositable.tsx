import type { ComponentProps, ReactNode } from "react";

type RootProps = { children: ReactNode };

export function Root({ children }: RootProps) {
  return <div>{children}</div>;
}

export function Field(props: ComponentProps<"input">) {
  return <input {...props} />;
}

export function Label(props: ComponentProps<"label">) {
  return <label {...props} />;
}

type ErrorMessageProps = { message: string };

export function ErrorMessage({ message }: ErrorMessageProps) {
  return <span>{message}</span>;
}

type IconProps = { children: ReactNode };

export function Icon({ children }: IconProps) {
  return <span>{children}</span>;
}
