"use client";

import BattleCinema from "@/components/home/BattleCinema";
import { HomeContext, usePublishedHome } from "@/components/home/homeContent";

export default function DaiChienClient({ initialFilm }: { initialFilm: string }) {
  const { home, state } = usePublishedHome();
  return (
    <HomeContext.Provider value={home}>
      <BattleCinema initialFilm={initialFilm} loadingPlaylist={state === "loading"} />
    </HomeContext.Provider>
  );
}
