import React, { useEffect, useRef } from "react";

export function HeritageCanvas({ width, height, paint }: {
  width: number;
  height: number;
  paint: (context: CanvasRenderingContext2D) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, width, height);
    paint(context);
  }, [width, height, paint]);

  return <canvas ref={canvas} width={width} height={height} aria-hidden="true" />;
}
