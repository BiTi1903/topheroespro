import Link from "next/link";
import { Crown } from "lucide-react";

export default function Brand() {
  return (
    <Link className="wordmark" href="/">
      <span className="crest" aria-hidden="true"><Crown strokeWidth={1.65} /></span>
      Top Heroes
    </Link>
  );
}
