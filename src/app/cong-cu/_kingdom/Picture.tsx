export default function Picture({
  id,
  size = 40,
  wide = false,
  alt = "",
}: {
  id: string;
  size?: number;
  wide?: boolean;
  alt?: string;
}) {
  // The original PNGs include transparency and vary in aspect ratio, especially star rows.
  const width = wide ? size * 4 : size;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/kingdom/${id}.webp`}
      alt={alt}
      width={width}
      height={size}
      className="inline-block shrink-0 object-contain align-middle"
      style={{ width, height: size }}
      loading="lazy"
      decoding="async"
    />
  );
}
