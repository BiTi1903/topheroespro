import { KINGDOM_TABLES } from "@/data/site";
import { Kingdom } from "../_kingdom/Kingdom";
import Relics from "./Relics";

const tool = KINGDOM_TABLES[3];
export const metadata = { title: tool.titleVi, description: tool.descVi };

export default function Page() {
  return (
    <Kingdom tool={tool}>
      <Relics />
    </Kingdom>
  );
}
