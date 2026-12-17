import { KINGDOM_TABLES } from "@/data/site";
import { Kingdom } from "../_kingdom/Kingdom";
import Food from "./Food";

const tool = KINGDOM_TABLES[1];
export const metadata = { title: tool.titleVi, description: tool.descVi };

export default function Page() {
  return (
    <Kingdom tool={tool}>
      <Food />
    </Kingdom>
  );
}
