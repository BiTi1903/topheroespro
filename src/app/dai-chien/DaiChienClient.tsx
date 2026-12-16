import BattleCinema, { type FilmId } from "@/components/home/BattleCinema";

export default function DaiChienClient({
  adventure,
  initialFilm,
}: {
  adventure: boolean;
  initialFilm?: FilmId;
}) {
  return <BattleCinema adventure={adventure} initialFilm={initialFilm} />;
}
