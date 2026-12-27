import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { Color, Matrix4, type InstancedMesh, type Group } from "three";
import { layers } from "@/content/profile";

type Props = {
  section: RefObject<HTMLElement | null>;
  active: number | null;
  preview: number | null;
  onPreview: (index: number | null) => void;
  select: (index: number | null) => void;
  ready: (value: boolean) => void;
};
type Block = [
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  depth: number,
  color: string,
];
const paper = "#f2efe2",
  ink = "#474844",
  red = "#a82b25",
  gray = "#999992";
const parts: Block[][] = [
  [
    [0, 0, 0, 5.3, 0.14, 3.5, paper],
    [-1.9, 0.25, -0.3, 0.13, 0.45, 2.9, gray],
    [-0.25, 0.24, -1.3, 3.2, 0.42, 0.12, gray],
    [1.1, 0.18, 0.2, 1.7, 0.22, 1.9, paper],
    [0.5, 0.36, 0.2, 0.09, 0.17, 1.8, red],
    [-1.1, 0.15, 0.82, 1.25, 0.18, 0.43, ink],
  ],
  [
    [-0.6, 0, 0, 4.8, 0.17, 3.25, gray],
    [1.53, 0.13, 0, 0.95, 0.13, 3.25, paper],
    [-0.6, 0.2, -0.3, 5.2, 0.26, 0.16, paper],
    [-0.8, 0.22, 0.88, 4, 0.32, 0.16, paper],
    [-1.2, 0.29, 0.2, 0.3, 0.3, 3.6, red],
  ],
  [
    [0, 0, 0, 5, 0.14, 3.9, paper],
    [-1.6, 0.35, -0.46, 1.44, 0.56, 2.6, ink],
    [0.1, 0.36, -0.87, 1.7, 0.6, 0.98, gray],
    [0.1, 0.23, 0.77, 1.7, 0.32, 1.34, paper],
    [1.61, 0.31, 0.14, 0.24, 0.5, 3.32, red],
  ],
  [
    [0.36, 0, 0, 5.4, 0.2, 3.35, ink],
    [-1.46, 0.11, 0, 0.24, 0.13, 3.75, red],
  ],
  [
    [0, 0, 0, 5.8, 0.27, 4.1, paper],
    [1.75, 0.31, -0.51, 1.52, 0.39, 2.48, gray],
    [-1.95, 0.31, 0.5, 1.13, 0.34, 1.95, ink],
    [0, 0.25, 0.21, 3, 0.17, 0.22, red],
  ],
];
for (let i = 0; i < 10; i++) {
  parts[3].push([-0.92 + i * 0.32, 0.31, 0, 0.16, 0.47, 2.83, paper]);
  parts[0].push([-1.44 + i * 0.195, 0.12, -0.45, 0.09, 0.1, 1.22, gray]);
}
const accent = new Color(red);
const slabTint = new Color();
// Each floor moves and responds to clicks independently. The blocks within it move together.
function Floor({ blocks, emphasis }: { blocks: Block[]; emphasis: number }) {
  const intensity = useRef(0);
  const mesh = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  useLayoutEffect(() => {
    const batch = mesh.current;
    if (!batch) return;
    const matrix = new Matrix4();
    const tint = new Color();
    blocks.forEach(([x, y, z, width, height, depth, color], index) => {
      batch.setMatrixAt(
        index,
        matrix.makeScale(width, height, depth).setPosition(x, y, z),
      );
      batch.setColorAt(index, tint.set(color));
    });
    batch.instanceMatrix.needsUpdate = true;
    if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
    batch.computeBoundingSphere();
    invalidate();
  }, [blocks, invalidate]);

  // Request frames only until the selected slab reaches its target tint.
  useFrame((_, delta) => {
    const batch = mesh.current;
    if (!batch || intensity.current === emphasis) return;
    const next =
      emphasis +
      (intensity.current - emphasis) * Math.exp(-16 * Math.min(delta, 0.05));
    intensity.current = Math.abs(next - emphasis) < 0.005 ? emphasis : next;
    batch.setColorAt(
      0,
      slabTint.set(blocks[0][6]).lerp(accent, intensity.current),
    );
    if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
    invalidate();
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, blocks.length]}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.94} />
    </instancedMesh>
  );
}
function Assembly({
  section,
  active,
  preview,
  onPreview,
  select,
  ready,
}: Props) {
  const assembly = useRef<Group>(null);
  const view = useRef({
    progress: 0,
    turn: 0,
    tilt: 0,
    drag: 0,
    visible: true,
  });
  useFrame(({ camera, invalidate }, delta) => {
    const root = assembly.current;
    const target = view.current;
    if (!root || !target.visible) return;
    const t = target.progress;
    const spread = active === null ? t : 1;
    const gap = 0.81 + spread * 0.96;
    const ease = 1 - Math.exp(-13 * Math.min(delta, 0.05));
    let moving = false;
    function approach(value: number, goal: number) {
      if (Math.abs(value - goal) < 0.001) return goal;
      moving = true;
      return value + (goal - value) * ease;
    }
    root.rotation.y = approach(
      root.rotation.y,
      -0.48 + 0.67 * t + target.turn + target.drag,
    );
    camera.position.y = approach(camera.position.y, 9 - 2.8 * t + target.tilt);
    camera.lookAt(0, 0, 0);
    root.children.forEach((floor, i) => {
      floor.position.y = approach(floor.position.y, (2 - i) * gap);
      floor.position.z = approach(floor.position.z, active === i ? 0.56 : 0);
      const connection = floor.getObjectByName("connection");
      if (connection) {
        const length =
          Math.max(0, Math.min(1, (spread - 0.48 - i * 0.07) * 3.5)) * gap;
        connection.scale.y = approach(connection.scale.y, length);
        connection.position.y = -connection.scale.y / 2;
        connection.visible = connection.scale.y > 0.01;
      }
    });
    if (moving) invalidate();
  });
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);
  const viewport = useThree((state) => state.viewport);
  useEffect(() => {
    const element = section.current;
    const root = assembly.current;
    if (!element || !root) return;
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      ready(false);
    };
    const restore = () => {
      ready(true);
      invalidate();
    };
    let frame = 0;
    const position = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const t = Math.max(
        0,
        Math.min(1, (innerHeight * 0.92 - bounds.top) / (innerHeight * 0.74)),
      );
      view.current.progress = t * t * (3 - 2 * t);
      invalidate();
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position);
    }
    const observer = new IntersectionObserver(([entry]) => {
      view.current.visible = entry.isIntersecting;
      if (entry.isIntersecting) {
        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
      } else window.removeEventListener("scroll", schedule);
    });
    let start: number | undefined;
    let rotation = 0;
    function down(e: PointerEvent) {
      if (!e.isPrimary) return;
      start = e.clientX;
      rotation = view.current.drag;
      canvas.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      if (!e.isPrimary) return;
      if (start !== undefined)
        view.current.drag = rotation + (e.clientX - start) * 0.009;
      else if (e.pointerType === "mouse") {
        view.current.turn = (e.offsetX / canvas.clientWidth - 0.5) * 0.48;
        view.current.tilt = (e.offsetY / canvas.clientHeight - 0.5) * 2;
      }
      invalidate();
    }
    function release() {
      start = undefined;
      view.current.turn = 0;
      view.current.tilt = 0;
      invalidate();
    }
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", release);
    canvas.addEventListener("lostpointercapture", release);
    observer.observe(canvas);
    window.addEventListener("resize", schedule);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restore);
    position();
    ready(true);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", release);
      canvas.removeEventListener("lostpointercapture", release);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restore);
    };
  }, [section, gl, ready, invalidate]);
  return (
    <group
      ref={assembly}
      scale={Math.min(viewport.width / 7.8, viewport.height / 9.7)}
    >
      {parts.map((floor, i) => (
        <group
          key={layers[i][0]}
          onPointerOver={(event) => {
            event.stopPropagation();
            if (event.pointerType === "mouse") onPreview(i);
          }}
          onPointerOut={() => onPreview(null)}
          onClick={(event) => {
            event.stopPropagation();
            if (event.delta < 6) select(active === i ? null : i);
          }}
        >
          {i < 4 && (
            <mesh
              name="connection"
              position={[-2.04, 0, 1.48]}
              scale={[1, 0, 1]}
            >
              <cylinderGeometry args={[0.024, 0.024, 1, 6]} />
              <meshBasicMaterial color="#ec9184" />
            </mesh>
          )}
          <Floor
            blocks={floor}
            emphasis={active === i ? 1 : preview === i ? 0.4 : 0}
          />
          {[
            [-1.8, 1.35],
            [1.96, -1.32],
          ].map(([x, z]) => (
            <mesh key={x} position={[x, -0.4, z]}>
              <cylinderGeometry args={[0.035, 0.035, 0.8, 8]} />
              <meshStandardMaterial color={gray} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
export default function Sculpture(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [7, 7, 11], zoom: 62 }}
      dpr={[1, matchMedia("(pointer: coarse)").matches ? 1.1 : 1.5]}
      frameloop="demand"
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive five-layer software model"
    >
      <hemisphereLight intensity={1.5} color="#fffdf5" groundColor="#737171" />
      <directionalLight intensity={2.25} position={[-4, 8, 4]} />
      <Assembly {...props} />
    </Canvas>
  );
}
