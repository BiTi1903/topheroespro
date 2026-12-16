"use client";

import { useEffect, useState } from "react";

// Keep the current art on screen while the next image loads and decodes.
// Only the two layers involved in a transition need to be mounted.
export default function SceneBackdrop({ src }: { src: string }) {
  const [layers, setLayers] = useState([src]);

  useEffect(() => {
    if (layers.at(-1) === src) return;
    let current = true;
    const image = new Image();
    image.src = src;
    image.decode().then(() => {
      if (current) setLayers([layers[layers.length - 1], src]);
    }).catch(() => { /* Keep the previous illustration if a remote file is unavailable. */ });
    return () => { current = false; };
  }, [src, layers]);

  useEffect(() => {
    if (layers.length < 2) return;
    const timer = window.setTimeout(() => setLayers(layers.slice(-1)), 300);
    return () => window.clearTimeout(timer);
  }, [layers]);

  return <div className="scene-art" aria-hidden>
    {layers.map((url, i) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img key={url} src={url} className={i ? "art-arriving" : "art-base"}
        fetchPriority={i ? "auto" : "low"} loading={i ? "eager" : "lazy"} decoding="async" alt="" />
    ))}
  </div>;
}
