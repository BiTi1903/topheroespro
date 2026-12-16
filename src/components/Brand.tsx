import Link from "next/link";
import { SITE } from "@/data/site";

export default function Brand() {
  return (
    <Link className="wordmark" href="/">
      <span className="crest" aria-hidden="true" />
      {SITE.name}
    </Link>
  );
}
