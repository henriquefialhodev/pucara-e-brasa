import type { ComponentProps, ReactNode } from "react";

const looks = {
  main: "bg-ember text-coal hover:bg-ember-bright focus-visible:bg-ember-bright",
  second:
    "bg-night/45 text-ash inset-ring-[1.5px] inset-ring-clay hover:bg-clay hover:text-coal",
};

type Look = keyof typeof looks;

function buttonClass(look: Look, className: string) {
  return `min-h-13.5 items-center justify-center rounded-control px-[clamp(1.25rem,7.2vw,1.75rem)] text-button font-bold whitespace-nowrap transition active:scale-98 ${looks[look]} ${className}`;
}

type ButtonLinkProps = {
  href: string;
  look: Look;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  href,
  look,
  className = "inline-flex",
  children,
}: ButtonLinkProps) {
  return (
    <a href={href} className={buttonClass(look, className)}>
      {children}
    </a>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  type: "button" | "submit";
  look: Look;
};

/** Looks the same as ButtonLink, for what happens on the same page. */
export function Button({
  look,
  className = "inline-flex",
  ...props
}: ButtonProps) {
  return <button className={buttonClass(look, className)} {...props} />;
}
