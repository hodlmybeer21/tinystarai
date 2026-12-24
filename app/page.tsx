import Link from "next/link";
import { Orbit } from "lucide-react";

export default function Home() {
  return (
    <>
      <div className="sky"><Orbit size={96} strokeWidth={1.25} aria-hidden="true" /></div>
      <p className="caption">Sample storyboard</p>
      <h1>The little comet</h1>
      <p>Can a comet find its way home? Step through three illustrated scenes from a make-believe music video.</p>
      <Link className="advance" href="/create" prefetch={false}>Open sample preview →</Link>
    </>
  );
}
