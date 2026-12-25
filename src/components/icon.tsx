const paths = {
  "arrow-left": "M20 12H4M10 6l-6 6 6 6",
  "arrow-right": "M4 12h16M14 6l6 6-6 6",
};

type IconProps = {
  name: keyof typeof paths;
  className: string;
};

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      className={`size-6 shrink-0 fill-none ${className}`}
      viewBox="0 0 24 24"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
