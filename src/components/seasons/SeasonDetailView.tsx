import type { SeasonEntry } from "@/data/seasons";
import SeasonWorld3D from "@/components/seasons3d/SeasonWorld3D";

interface SeasonDetailViewProps {
  season: SeasonEntry;
}

export default function SeasonDetailView({ season }: SeasonDetailViewProps) {
  return <SeasonWorld3D initialSeason={season.id} />;
}
