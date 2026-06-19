import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeRobot: React.FC<{ className?: string }> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const containerWidth = container.clientWidth || window.innerWidth;
    const containerHeight = container.clientHeight || window.innerHeight;
    
    const camera = new THREE.PerspectiveCamera(75, containerWidth / containerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(containerWidth, containerHeight);
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Simple Robot Character Construction
    const robotGroup = new THREE.Group();

    // Head
    const headGeo = new THREE.BoxGeometry(1.2, 1, 1);
    const bodyMat = new THREE.MeshPhongMaterial({ color: 0x4a90e2 });
    const head = new THREE.Mesh(headGeo, bodyMat);
    head.position.y = 1.2;
    robotGroup.add(head);

    // Visor
    const visorGeo = new THREE.PlaneGeometry(0.9, 0.4);
    const visorMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 1.2, 0.51);
    robotGroup.add(visor);

    // Eyes
    const eyeGeo = new THREE.CircleGeometry(0.08, 16);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.2, 1.2, 0.52);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.2, 1.2, 0.52);
    robotGroup.add(leftEye, rightEye);

    // Body
    const bodyGeo = new THREE.CapsuleGeometry(0.6, 1, 4, 16);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    robotGroup.add(body);

    scene.add(robotGroup);
    camera.position.z = 5;

    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = performance.now() * 0.001;

      robotGroup.position.y = Math.sin(time) * 0.2;
      robotGroup.rotation.y = Math.sin(time * 0.5) * 0.2;

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      headGeo.dispose();
      visorGeo.dispose();
      eyeGeo.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      visorMat.dispose();
      eyeMat.dispose();
    };
  }, []);

  return <div ref={containerRef} className={className} style={{ width: '100%', height: '100%' }} />;
};

export default ThreeRobot;
