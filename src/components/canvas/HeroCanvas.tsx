import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

export const HeroCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const particleMaterialRef = useRef<THREE.PointsMaterial | null>(null);
  const lineMaterialRef = useRef<THREE.LineBasicMaterial | null>(null);

  // Update materials when theme changes
  useEffect(() => {
    if (particleMaterialRef.current) {
      particleMaterialRef.current.color.setHex(theme === 'light' ? 0x0071e3 : 0x2997ff);
      particleMaterialRef.current.opacity = theme === 'light' ? 0.45 : 0.65;
      particleMaterialRef.current.blending = theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending;
      particleMaterialRef.current.needsUpdate = true;
    }
    if (lineMaterialRef.current) {
      lineMaterialRef.current.color.setHex(theme === 'light' ? 0x0071e3 : 0x2997ff);
      lineMaterialRef.current.opacity = theme === 'light' ? 0.05 : 0.09;
      lineMaterialRef.current.blending = theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending;
      lineMaterialRef.current.needsUpdate = true;
    }
  }, [theme]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let animationFrameId: number;
    let width = mount.clientWidth;
    let height = mount.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Particle Geometry: Minimal geometric digital grid / constellation
    const particleCount = 220;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const spreadX = 40;
    const spreadY = 24;
    const spreadZ = 12;

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * spreadX;
      const y = (Math.random() - 0.5) * spreadY;
      const z = (Math.random() - 0.5) * spreadZ;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      scales[i] = Math.random() * 0.8 + 0.4;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle Material: Apple UI Blue hue adapted to current theme
    const isLight = theme === 'light';
    const particleMaterial = new THREE.PointsMaterial({
      color: isLight ? 0x0071e3 : 0x2997ff,
      size: 0.16,
      transparent: true,
      opacity: isLight ? 0.45 : 0.65,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    particleMaterialRef.current = particleMaterial;

    const pointCloud = new THREE.Points(geometry, particleMaterial);
    scene.add(pointCloud);

    // Subtle connecting lines between nearby points
    const lineMaterial = new THREE.LineBasicMaterial({
      color: isLight ? 0x0071e3 : 0x2997ff,
      transparent: true,
      opacity: isLight ? 0.05 : 0.09,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    lineMaterialRef.current = lineMaterial;

    // Mouse tracking with smooth damping
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / width - 0.5) * 2;
      targetY = -((e.clientY - rect.top) / height - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!mount) return;
      width = mount.clientWidth;
      height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth camera / point cloud inertia
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      pointCloud.rotation.y = elapsedTime * 0.03 + mouseX * 0.3;
      pointCloud.rotation.x = Math.sin(elapsedTime * 0.05) * 0.08 + mouseY * 0.2;

      // Subtle pulse to positions (harmonic wave mimicking signal frequency)
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const initialY = initialPositions[i3 + 1];
        const initialX = initialPositions[i3];

        // Wave equation
        posArray[i3 + 1] = initialY + Math.sin(elapsedTime * 0.8 + initialX * 0.2) * 0.35;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      geometry.dispose();
      particleMaterial.dispose();
      lineMaterial.dispose();
      renderer.dispose();

      if (mount && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};
