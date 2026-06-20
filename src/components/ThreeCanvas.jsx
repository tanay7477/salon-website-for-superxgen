import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // 1. Scene Setup
    const scene = new THREE.Scene();

    // 2. Camera Setup
    const width = containerRef.current?.clientWidth || 300;
    const height = containerRef.current?.clientHeight || 300;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // Warm Gold Key Light
    const goldLight = new THREE.PointLight(0xFFE082, 8, 100);
    goldLight.position.set(5, 5, 5);
    scene.add(goldLight);

    // Cyan Fill Light
    const cyanLight = new THREE.PointLight(0x66FCF1, 5, 100);
    cyanLight.position.set(-5, -5, 4);
    scene.add(cyanLight);

    // Purple Rim Light
    const purpleLight = new THREE.PointLight(0x9c27b0, 4, 50);
    purpleLight.position.set(0, 5, -5);
    scene.add(purpleLight);

    // 5. 3D Meshes - "The Royal Jewel" (Procedural Multi-Faceted Gemstone)
    const geometry = new THREE.IcosahedronGeometry(0.8, 1); // Faceted crystal structure
    
    // Shiny Gold Metallic Material with flat facet shading
    const material = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      metalness: 0.9,
      roughness: 0.15,
      flatShading: true // Creates sharp facet reflections
    });
    const jewel = new THREE.Mesh(geometry, material);
    scene.add(jewel);

    // Subtle Cyan Wireframe Overlay
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x66FCF1,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const jewelWireframe = new THREE.Mesh(geometry, wireframeMat);
    jewelWireframe.scale.setScalar(1.008);
    scene.add(jewelWireframe);

    // 6. Orbital Rings (Cosmic luxury timepiece design)
    // Ring 1: Inner Gold Ring
    const ring1Geom = new THREE.TorusGeometry(1.2, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      metalness: 0.95,
      roughness: 0.1
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    scene.add(ring1);

    // Ring 2: Outer Cyan Ring
    const ring2Geom = new THREE.TorusGeometry(1.4, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x66FCF1,
      metalness: 0.95,
      roughness: 0.1
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    // Orient Ring 2 differently
    ring2.rotation.x = Math.PI / 3;
    scene.add(ring2);

    // 7. Floating Starfield Particles (250 floating points)
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      // Spherical distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.8 + Math.random() * 1.5;

      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x66FCF1,
      size: 0.038,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    const starField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(starField);

    // 8. Mouse Tracker & Smooth Interpolation
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      targetX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      targetY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 9. Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 10. WebGL Render Loop
    const startTime = performance.now();
    let animationFrameId;

    const tick = () => {
      const elapsed = (performance.now() - startTime) * 0.001;

      // Lerp mouse coordinates
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      // Jewel slow auto-rotation + mouse tilt
      jewel.rotation.y = elapsed * 0.18 + mouseX * 0.8;
      jewel.rotation.x = elapsed * 0.10 + mouseY * 0.5;

      jewelWireframe.rotation.y = jewel.rotation.y;
      jewelWireframe.rotation.x = jewel.rotation.x;

      // Ring 1 spin on Y & X
      ring1.rotation.y = elapsed * 0.45;
      ring1.rotation.x = elapsed * 0.18 + mouseY * 0.3;

      // Ring 2 spin on X & Z in reverse
      ring2.rotation.y = -elapsed * 0.35 + mouseX * 0.4;
      ring2.rotation.z = elapsed * 0.22;

      // Slow reverse rotation for star field particles
      starField.rotation.y = -elapsed * 0.05;
      starField.rotation.x = -elapsed * 0.02;

      renderer.render(scene, camera);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    tick();

    // 11. Clean Up on Unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
      
      geometry.dispose();
      material.dispose();
      wireframeMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="three-canvas-container glass-panel animate-fade-in"
      style={{
        width: '100%',
        height: '350px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: 'radial-gradient(circle at center, rgba(197, 168, 128, 0.03) 0%, transparent 80%)',
        border: '1px solid rgba(255, 255, 255, 0.03)',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: 'inset 0 0 30px rgba(102, 252, 241, 0.02)'
      }}
    >
      <canvas 
        ref={canvasRef} 
        style={{ 
          width: '100%', 
          height: '100%', 
          outline: 'none',
          display: 'block' 
        }} 
      />
    </div>
  );
}
