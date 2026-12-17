import { KINGDOM_TABLES } from "@/data/site";
import { Kingdom } from "../_kingdom/Kingdom";
import CastleCalculator from "./CastleCalculator";

const tool = KINGDOM_TABLES[0];
export const metadata = { title: tool.titleVi, description: tool.descVi };

export default function CastlePage() {
  return (
    <Kingdom tool={tool}>
      <CastleCalculator />
    </Kingdom>
  );
}
