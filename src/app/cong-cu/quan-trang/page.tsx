import { KINGDOM_TABLES } from "@/data/site";
import { Kingdom } from "../_kingdom/Kingdom";
import Troops from "./Troops";

const tool = KINGDOM_TABLES[2];
export const metadata = { title: tool.titleVi, description: tool.descVi };

export default function Page() {
  return (
    <Kingdom tool={tool}>
      <Troops />
    </Kingdom>
  );
}
