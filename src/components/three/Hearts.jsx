import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hearts() {
  const ref = useRef(null);
  useEffect(() => {
    let renderer, frame;
    try { renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: true }); } catch { return; }
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    const light = new THREE.DirectionalLight(0xffffff, 2); light.position.set(3, 5, 6);
    scene.add(new THREE.AmbientLight(0xffffff, 1.2), light);
    const s = new THREE.Shape();
    s.moveTo(0, -1.1); s.bezierCurveTo(-0.4, -0.7, -1.3, -0.1, -1.3, 0.5); s.bezierCurveTo(-1.3, 1.3, -0.3, 1.4, 0, 0.7);
    s.bezierCurveTo(0.3, 1.4, 1.3, 1.3, 1.3, 0.5); s.bezierCurveTo(1.3, -0.1, 0.4, -0.7, 0, -1.1);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelSize: 0.15, bevelThickness: 0.15 }); geo.center();
    const mats = [0xf472b6, 0xa78bfa, 0xfbcfe8].map((color) => new THREE.MeshPhongMaterial({ color, transparent: true, opacity: 0.6 }));
    const hearts = Array.from({ length: 50 }, (_, i) => {
      const m = new THREE.Mesh(geo, mats[i % 3]);
      m.position.set((i % 2 ? 1 : -1) * (3 + Math.random() * 8), Math.random() * 14 - 7, 4 - i * 1.2);
      m.scale.setScalar(0.2 + Math.random() * 0.45); scene.add(m); return m;
    });
    const size = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    size(); addEventListener("resize", size);
    const draw = (ms) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      cam.position.z = 10 - (max > 0 && !calm ? scrollY / max : 0) * 40;
      hearts.forEach((m, i) => { m.rotation.y = calm ? 0 : ms / 2000 + i; });
      renderer.render(scene, cam); frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); geo.dispose(); mats.forEach((m) => m.dispose()); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }} />;
}
