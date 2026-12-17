import { KINGDOM_TABLES } from "@/data/site";
import { Kingdom } from "../_kingdom/Kingdom";
import Village from "./Village";

const tool = KINGDOM_TABLES[5];
export const metadata = { title: tool.titleVi, description: tool.descVi };

export default function Page() {
  return (
    <Kingdom tool={tool}>
      <Village />
    </Kingdom>
  );
}
