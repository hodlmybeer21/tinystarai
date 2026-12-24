"use client";

import { useState } from "react";
import { Moon, Orbit, Sparkles } from "lucide-react";

const scenes = [
  { icon: Moon, title: "A quiet launch", text: "A little comet slips out from behind the moon. The stars have gone dark." },
  { icon: Orbit, title: "Around the rings", text: "The comet loops around a planet. A trail of gold catches on its rings." },
  { icon: Sparkles, title: "A path home", text: "One by one, the stars light up in the comet’s wake. Now it can see the way home." },
];

export default function Preview() {
  const [index, setIndex] = useState(0);
  const { icon: Picture, title, text } = scenes[index];
  const last = index === scenes.length - 1;

  return (
    <>
      <h1>Sample-only preview</h1>
      <section aria-live="polite" aria-atomic="true">
        <div className="sky"><Picture size={96} strokeWidth={1.25} aria-hidden="true" /></div>
        <p className="caption">Scene {index + 1} of {scenes.length}</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </section>
      <button className="advance" onClick={() => setIndex(last ? 0 : index + 1)}>
        {last ? "Start again" : "Next scene →"}
      </button>
    </>
  );
}
