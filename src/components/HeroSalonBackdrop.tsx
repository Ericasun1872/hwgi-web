"use client";

import { useEffect, useState } from "react";

const SCENES = [
  { src: "/hero-spring-2.jpg", position: "center 42%" },
  { src: "/hero-summer-4.jpg", position: "36% center" },
  { src: "/hero-autumn-3.jpg", position: "72% center" },
  { src: "/hero-winter-1.jpg", position: "center center" },
] as const;

const INTERVAL_MS = 7000;

export function HeroSalonBackdrop() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % SCENES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero__visual" aria-hidden>
      {SCENES.map((scene, i) => (
        <div
          key={scene.src}
          className={
            i === index
              ? "hero__scene is-active"
              : "hero__scene"
          }
          style={{
            backgroundImage: `url("${scene.src}")`,
            backgroundPosition: scene.position,
          }}
        />
      ))}
    </div>
  );
}
