import { memo, useEffect, useRef, useState } from "react";
import { ShaderMount } from "@paper-design/shaders-react";
import {
  ditheringFragmentShader,
  getShaderColorFromString,
  ShaderFitOptions,
  DitheringShapes,
  DitheringTypes,
} from "@paper-design/shaders";

// Patch the warp shape: inject u_mouse and apply a smooth push displacement
// before the warp loop. Using toMouse directly (no normalize) means displacement
// is zero at the cursor center and grows proportionally with distance, forming a
// smooth dome — warp lines part around the cursor without pinching or collapsing.
const mouseShader = ditheringFragmentShader
  .replace(
    "out vec4 fragColor;",
    "uniform vec2 u_mouse;\nout vec4 fragColor;"
  )
  .replace(
    "shapeUV *= .003;",
    `shapeUV *= .003;
    vec2 fragNorm = gl_FragCoord.xy / u_resolution;
    vec2 toMouse = fragNorm - u_mouse;
    float dist2 = dot(toMouse, toMouse);
    shapeUV += toMouse * exp(-dist2 * 10.0) * 2.0;`
  );

interface DitheringInteractiveProps {
  colorBack?: string;
  colorFront?: string;
  shape?: keyof typeof DitheringShapes;
  type?: keyof typeof DitheringTypes;
  size?: number;
  speed?: number;
  frame?: number;
  fit?: keyof typeof ShaderFitOptions;
  scale?: number;
  rotation?: number;
  originX?: number;
  originY?: number;
  offsetX?: number;
  offsetY?: number;
  worldWidth?: number;
  worldHeight?: number;
}

export const DitheringInteractive = memo(function DitheringInteractiveImpl({
  speed = 1,
  frame = 0,
  colorBack = "#000000",
  colorFront = "#00b2ff",
  shape = "sphere" as keyof typeof DitheringShapes,
  type = "4x4" as keyof typeof DitheringTypes,
  size = 2,
  fit = "none" as keyof typeof ShaderFitOptions,
  scale = 1,
  rotation = 0,
  originX = 0.5,
  originY = 0.5,
  offsetX = 0,
  offsetY = 0,
  worldWidth = 0,
  worldHeight = 0,
}: DitheringInteractiveProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<[number, number]>([0.5, 0.5]);
  const targetRef = useRef<[number, number]>([0.5, 0.5]);
  const currentRef = useRef<[number, number]>([0.5, 0.5]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect) return;
      targetRef.current = [
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height, // flip Y for WebGL coords
      ];
    };

    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      const dx = tgt[0] - cur[0];
      const dy = tgt[1] - cur[1];
      if (Math.abs(dx) > 0.0005 || Math.abs(dy) > 0.0005) {
        cur[0] += dx * 0.06;
        cur[1] += dy * 0.06;
        setMouse([cur[0], cur[1]]);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMouseMove);
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const uniforms = {
    u_colorBack: getShaderColorFromString(colorBack),
    u_colorFront: getShaderColorFromString(colorFront),
    u_shape: DitheringShapes[shape],
    u_type: DitheringTypes[type],
    u_pxSize: size,
    u_fit: ShaderFitOptions[fit],
    u_scale: scale,
    u_rotation: rotation,
    u_offsetX: offsetX,
    u_offsetY: offsetY,
    u_originX: originX,
    u_originY: originY,
    u_worldWidth: worldWidth,
    u_worldHeight: worldHeight,
    u_mouse: mouse,
  };

  return (
    <div ref={wrapperRef} style={{ position: "absolute", inset: 0 }}>
      <ShaderMount
        fragmentShader={mouseShader}
        uniforms={uniforms}
        speed={speed}
        frame={frame}
        width="100%"
        height="100%"
      />
    </div>
  );
});
