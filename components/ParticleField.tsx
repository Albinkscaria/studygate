"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(1); // force 1x — no retina overdraw
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
    camera.position.z = 80;

    // Reduced to 400 particles (was 800) — halves GPU work
    const COUNT = 400;
    const positions = new Float32Array(COUNT * 3);
    const targets = new Float32Array(COUNT * 3);

    const gatePoints: [number, number][] = [];
    for (let col = 0; col < 6; col++) {
      const x = (col - 2.5) * 8;
      for (let y = -20; y < 10; y += 2) gatePoints.push([x, y]);
    }
    for (let x = -22; x < 22; x += 1.5) gatePoints.push([x, 10]);
    for (let x = -22; x < 22; x += 1.5) gatePoints.push([x, 12]);
    for (let x = -10; x < 10; x += 1.5) {
      for (let y = 12; y < 22; y += 2) gatePoints.push([x, y]);
    }
    for (let x = -6; x < 6; x += 2) gatePoints.push([x, 24]);

    for (let i = 0; i < COUNT; i++) {
      const pt = gatePoints[i % gatePoints.length];
      targets[i * 3] = pt[0] + (Math.random() - 0.5) * 2;
      targets[i * 3 + 1] = pt[1] + (Math.random() - 0.5) * 2;
      targets[i * 3 + 2] = (Math.random() - 0.5) * 8;
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xaa8c78,
      size: 0.6,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let progress = 0;
    // Throttle scroll reads — don't read on every frame
    let scrollY = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Use a fixed lerp factor — no per-frame scroll reads
    let animId: number;
    let frame = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      frame++;

      // Only update particles every 2nd frame to halve CPU cost
      if (frame % 2 !== 0) {
        renderer.render(scene, camera);
        return;
      }

      progress = Math.min(1, progress + 0.01);
      const scrollFactor = Math.min(1, scrollY / (window.innerHeight * 0.6));
      const pos = geo.attributes.position.array as Float32Array;

      for (let i = 0; i < COUNT; i++) {
        const tx = targets[i * 3] + scrollFactor * (Math.random() - 0.5) * 20;
        const ty = targets[i * 3 + 1] + scrollFactor * (Math.random() - 0.5) * 20;
        pos[i * 3] += (tx - pos[i * 3]) * 0.025 * progress;
        pos[i * 3 + 1] += (ty - pos[i * 3 + 1]) * 0.025 * progress;
        pos[i * 3 + 2] += (targets[i * 3 + 2] - pos[i * 3 + 2]) * 0.025;
      }
      geo.attributes.position.needsUpdate = true;
      points.rotation.y += 0.0003;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}
