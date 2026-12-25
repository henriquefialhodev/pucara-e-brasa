const files = import.meta.glob<string>("../assets/images/*.{avif,jpg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const dish = { widths: [480, 800, 1200], width: 1200, height: 1600 };
const strip = { widths: [480, 800, 1200], width: 1200, height: 900 };
const fire = { widths: [768, 1280, 1920], width: 1920, height: 1878 };

const photos = {
  hero: { widths: [768, 1280, 1920], width: 1920, height: 855 },
  "hero-portrait": { widths: [768, 1280], width: 1280, height: 1563 },
  "clay-pot": dish,
  steak: dish,
  octopus: dish,
  pork: dish,
  "apple-tart": dish,
  "pot-over-fire": fire,
  "grill-flames": fire,
  "dining-room": { widths: [768, 1280, 1920], width: 1920, height: 1440 },
  "long-table": { widths: [480, 800, 1200], width: 1200, height: 1200 },
  "embers-background": { widths: [1600], width: 1600, height: 1067 },
  mackerel: strip,
  wine: strip,
  bread: strip,
  potatoes: strip,
  embers: strip,
  garlic: strip,
};

export type PhotoName = keyof typeof photos;

type Format = "avif" | "jpg";

function fileUrl(name: PhotoName, width: number, format: Format) {
  const url = files[`../assets/images/${name}-${width}.${format}`];

  if (!url) {
    throw new Error(`Missing photo: ${name}-${width}.${format}`);
  }

  return url;
}

function srcSet(name: PhotoName, format: Format) {
  return photos[name].widths
    .map((width) => `${fileUrl(name, width, format)} ${width}w`)
    .join(", ");
}

type PhotoProps = {
  name: PhotoName;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  alternative?: { name: PhotoName; media: string };
};

export function Photo({
  name,
  alt,
  sizes,
  className = "",
  priority = false,
  alternative,
}: PhotoProps) {
  const { width, height } = photos[name];

  return (
    <picture>
      {alternative &&
        (["avif", "jpg"] as const).map((format) => (
          <source
            key={format}
            media={alternative.media}
            type={format === "avif" ? "image/avif" : "image/jpeg"}
            srcSet={srcSet(alternative.name, format)}
            sizes={sizes}
            width={photos[alternative.name].width}
            height={photos[alternative.name].height}
          />
        ))}
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
      <img
        className={`size-full object-cover ${className}`}
        src={fileUrl(name, width, "jpg")}
        srcSet={srcSet(name, "jpg")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}
