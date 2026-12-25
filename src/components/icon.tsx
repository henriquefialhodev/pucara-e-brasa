const paths = {
  "arrow-left": "M20 12H4M10 6l-6 6 6 6",
  "arrow-right": "M4 12h16M14 6l6 6-6 6",
  pin: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21ZM14.5 9.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0Z",
  clock: "M20.5 12a8.5 8.5 0 1 1-17 0a8.5 8.5 0 1 1 17 0ZM12 7v5l3.3 2",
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
