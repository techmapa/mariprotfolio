import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ACCENTS, useAccent } from '../lib/accent';
import { shouldReduceMotion } from '../lib/motion';

/**
 * Glossy dark 3D shape for the hero. It morphs, floats, spins slowly and leans
 * toward the cursor, with accent-coloured lights orbiting it. On an accent change
 * the light colour fades over and the shape gives a short pulse. Pauses when off
 * screen. Reduce-motion handling is controlled in lib/motion.ts.
 */
export default function Centerpiece({ onReady }: { onReady?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const accentLights = useRef<THREE.DirectionalLight[]>([]);
  const renderStill = useRef<() => void>(() => {});
  const { accent } = useAccent();
  const initialAccent = useRef(accent);
  const targetColor = useRef(new THREE.Color(ACCENTS[accent].hex));
  const pulseAt = useRef(-Infinity);
  const previousAccent = useRef(accent);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // No WebGL: the CSS fallback sphere stays visible.
    }
    const reduceMotion = shouldReduceMotion();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Soft studio reflections give the dark surface a smooth chrome sheen.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.45;
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const segments = window.innerWidth < 700 ? 96 : 160;
    const radius = 1.45;
    const geometry = new THREE.SphereGeometry(radius, segments, segments);
    const position = geometry.attributes.position as THREE.BufferAttribute;
    const base = Float32Array.from(position.array as Float32Array);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x111114,
      metalness: 0.9,
      roughness: 0.26,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const accentHex = ACCENTS[initialAccent.current].hex;
    const key = new THREE.DirectionalLight(accentHex, 2.2);
    key.position.set(-3.5, 1.5, 3);
    const rim = new THREE.DirectionalLight(accentHex, 3);
    rim.position.set(2.5, -2.5, -2.5);
    scene.add(key, rim);
    accentLights.current = [key, rim];
    targetColor.current.setHex(accentHex);

    const morph = (t: number) => {
      const arr = position.array as Float32Array;
      for (let i = 0; i < position.count; i++) {
        const x = base[i * 3];
        const y = base[i * 3 + 1];
        const z = base[i * 3 + 2];
        const d =
          0.16 * Math.sin(2.2 * x + t) * Math.sin(2.4 * y + t * 1.3) * Math.sin(2.1 * z + t * 0.8) +
          0.05 * Math.sin(5 * x + 4 * y + t * 1.7);
        const k = 1 + d / radius;
        arr[i * 3] = x * k;
        arr[i * 3 + 1] = y * k;
        arr[i * 3 + 2] = z * k;
      }
      position.needsUpdate = true;
      geometry.computeVertexNormals();
    };

    let mouseX = 0;
    let mouseY = 0;
    let rotX = 0;
    let rotY = 0;
    const onPointer = (event: PointerEvent) => {
      mouseX = event.clientX / window.innerWidth - 0.5;
      mouseY = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const render = (time: number) => {
      morph(time * 0.0008);

      // Leans toward the cursor while slowly spinning.
      rotX += (mouseY * 0.6 - rotX) * 0.05;
      rotY += (mouseX * 0.9 + time * 0.0003 - rotY) * 0.05;
      mesh.rotation.set(rotX, rotY, Math.sin(time * 0.0004) * 0.08);

      // Floats up and down and gently breathes; a short pulse when the accent changes.
      const sincePulse = (time - pulseAt.current) / 900;
      const pulse = sincePulse >= 0 && sincePulse < 1 ? Math.sin(sincePulse * Math.PI) * 0.07 : 0;
      mesh.position.y = Math.sin(time * 0.0011) * 0.12;
      mesh.scale.setScalar(1 + Math.sin(time * 0.0014) * 0.02 + pulse);

      // Accent lights orbit the shape so highlights sweep across it.
      const a = time * 0.00045;
      key.position.set(Math.cos(a) * 4, 1.5 + Math.sin(a * 1.3) * 1.2, Math.sin(a) * 4 + 1);
      rim.position.set(-Math.cos(a) * 3.5, -2 + Math.sin(a * 0.9), -Math.sin(a) * 3.5 - 1);

      // Fade light colour toward the current accent instead of snapping.
      key.color.lerp(targetColor.current, 0.06);
      rim.color.lerp(targetColor.current, 0.06);

      renderer.render(scene, camera);
    };
    renderStill.current = () => render(0);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reduceMotion) render(0);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let frame = 0;
    let visible = true;
    const tick = (time: number) => {
      frame = 0;
      if (!visible) return;
      render(time);
      frame = requestAnimationFrame(tick);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduceMotion) frame = requestAnimationFrame(tick);
    });
    visibility.observe(host);

    if (reduceMotion) render(0);
    else frame = requestAnimationFrame(tick);
    onReady?.();

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  useEffect(() => {
    targetColor.current.setHex(ACCENTS[accent].hex);
    if (shouldReduceMotion()) {
      accentLights.current.forEach((light) => light.color.setHex(ACCENTS[accent].hex));
      renderStill.current();
    } else if (previousAccent.current !== accent) {
      pulseAt.current = performance.now();
    }
    previousAccent.current = accent;
  }, [accent]);

  return <div ref={hostRef} className="absolute inset-0" />;
}
