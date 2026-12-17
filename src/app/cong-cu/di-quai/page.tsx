import { KINGDOM_TABLES } from "@/data/site";
import { Kingdom } from "../_kingdom/Kingdom";
import Behemoth from "./Behemoth";

const tool = KINGDOM_TABLES[4];
export const metadata = { title: tool.titleVi, description: tool.descVi };

export default function Page() {
  return (
    <Kingdom tool={tool}>
      <Behemoth />
    </Kingdom>
  );
}
