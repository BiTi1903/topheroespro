import type { ChronicleId } from "@/data/seasons";

export default function SeasonArt({ id, compact = false }: { id: ChronicleId; compact?: boolean }) {
  const base = `/images/seasons/chronicle/${id}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" width={1200} height={675} src={base + "-480.webp"}
      srcSet={compact ? undefined : `${base}-480.webp 480w, ${base}-1200.webp 1200w`}
      sizes={compact ? undefined : "(max-width: 740px) 100vw, 900px"}
      loading={compact ? "lazy" : "eager"} decoding="async" />
  );
}
