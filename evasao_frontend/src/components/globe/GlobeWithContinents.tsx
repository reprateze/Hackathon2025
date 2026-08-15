// src/components/GlobeWithContinents.tsx
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from '../../../node_modules/three/examples/jsm/controls/OrbitControls.js';

const GlobeWithContinents: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true, alpha: true });
    renderer.setSize(700, 656);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 700 / 656, 0.1, 1000);
    camera.position.z = 3.0;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;

    const points: THREE.Vector3[] = [];
    const R = 1;

    const loadTextureAndGeneratePoints = async () => {
      const image = await loadImage(new URL('/image/land_ocean_ice_2048.png', import.meta.url).href);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      canvas.width = image.width;
      canvas.height = image.height;
      ctx.drawImage(image, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      const width = canvas.width;
      const height = canvas.height;

for (let lat = -90; lat <= 90; lat += 1.5) {
  // Densidade ajustada conforme a latitude (evita buracos nos polos)
  const stepLon = 1.5 / Math.cos(THREE.MathUtils.degToRad(lat));

  for (let lon = -180; lon < 180; lon += stepLon) {
    const x = ((lon + 180) / 360) * width;
    const y = ((90 - lat) / 180) * height;

    if (x <= 1 || x >= width - 2) continue;

    const i = (Math.floor(y) * width + Math.floor(x)) * 4;

    const r = imgData[i];
    const g = imgData[i + 1];
    const b = imgData[i + 2];
    const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    if (brightness > 30 && brightness < 200) {
      const latRad = THREE.MathUtils.degToRad(lat);
      const lonRad = THREE.MathUtils.degToRad(lon);

      const px = R * Math.cos(latRad) * Math.cos(lonRad);
      const py = R * Math.sin(latRad);
      const pz = R * Math.cos(latRad) * Math.sin(lonRad);

      points.push(new THREE.Vector3(px, py, pz));
    }
  }
}


      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.PointsMaterial({ color: 0x00aaff, size: 0.025 });
      const globePoints = new THREE.Points(geometry, material);
      scene.add(globePoints);

      animate();
    };

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    const loadImage = (src: string): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = src;
        img.onload = () => resolve(img);
      });
    };

    loadTextureAndGeneratePoints();

    return () => {
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={700}
      height={656}
      style={{ outline: 'none', marginTop: '-4rem' }}
    />
  );
};

export default GlobeWithContinents;