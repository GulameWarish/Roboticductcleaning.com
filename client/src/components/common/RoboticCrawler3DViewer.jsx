import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw } from 'lucide-react';

const RoboticCrawler3DViewer = ({ className = '', isFullHero = false }) => {
  const mountRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = mount.clientWidth || window.innerWidth;
    let height = mount.clientHeight || window.innerHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = null; // transparent background

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 4.4);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // 2. Realistic Industrial Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(6, 9, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.9);
    fillLight.position.set(-6, 3, -4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
    rimLight.position.set(0, 4, -6);
    scene.add(rimLight);

    // Blue/Cyan Optical Dome Glow
    const headlight = new THREE.PointLight(0x38bdf8, 2.5, 8);
    headlight.position.set(0, 0.4, 1.8);
    scene.add(headlight);

    // 3. 3D Robotic Crawler Groups (Offset Group for Layout Positioning + Vehicle Group for In-Place Rotation)
    const crawlerOffsetGroup = new THREE.Group();
    scene.add(crawlerOffsetGroup);

    const updateOffsetPosition = (w) => {
      const isDesktop = w >= 1024;
      if (isFullHero) {
        if (isDesktop) {
          // Position prominently in the right half of the hero section
          crawlerOffsetGroup.position.set(1.5, -0.05, 0);
          crawlerOffsetGroup.scale.set(1.15, 1.15, 1.15);
        } else {
          // On mobile/tablet, center below headline
          crawlerOffsetGroup.position.set(0, -0.65, 0);
          crawlerOffsetGroup.scale.set(0.95, 0.95, 0.95);
        }
      } else {
        crawlerOffsetGroup.position.set(0, 0, 0);
        crawlerOffsetGroup.scale.set(1, 1, 1);
      }
    };
    updateOffsetPosition(width);

    const crawlerVehicleGroup = new THREE.Group();
    crawlerOffsetGroup.add(crawlerVehicleGroup);

    // Contact Ground Shadow Disc for Realism
    try {
      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = 128;
      shadowCanvas.height = 128;
      const ctx = shadowCanvas.getContext('2d');
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.35)');
      grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.12)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
      const shadowGeo = new THREE.PlaneGeometry(3.2, 3.2);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
      });
      const groundShadow = new THREE.Mesh(shadowGeo, shadowMat);
      groundShadow.rotation.x = -Math.PI / 2;
      groundShadow.position.y = -0.05;
      crawlerVehicleGroup.add(groundShadow);
    } catch {
      // Fallback if canvas is unavailable
    }

    // Industrial Materials
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.85,
    });
    const armorPlateMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.9,
    });
    const wheelTireMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      roughness: 0.8,
      metalness: 0.2,
    });
    const wheelRimMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.2,
      metalness: 0.95,
    });
    const cameraBodyMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.3,
      metalness: 0.8,
    });
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.1,
      metalness: 0.9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.6,
    });
    const headlightLensMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.2,
    });
    const brushNylonMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48, // Rose engineering accent
      roughness: 0.6,
      metalness: 0.1,
    });
    const bronzeCouplingMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.9,
    });

    // Main Heavy-Gauge Chassis Body
    const chassisGeo = new THREE.BoxGeometry(1.65, 0.55, 2.25);
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.y = 0.35;
    crawlerVehicleGroup.add(chassis);

    // Top Protection Armor Plate
    const topPlateGeo = new THREE.BoxGeometry(1.45, 0.08, 1.95);
    const topPlate = new THREE.Mesh(topPlateGeo, armorPlateMat);
    topPlate.position.set(0, 0.66, 0);
    crawlerVehicleGroup.add(topPlate);

    // 4 High-Traction All-Terrain Knobby Wheels
    const wheelRadius = 0.42;
    const wheelThickness = 0.28;
    const wheelGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelThickness, 24);
    wheelGeo.rotateZ(Math.PI / 2);

    const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.55, wheelRadius * 0.55, wheelThickness + 0.02, 16);
    rimGeo.rotateZ(Math.PI / 2);

    const wheelPositions = [
      [-0.98, 0.35, 0.75],  // Front Left
      [0.98, 0.35, 0.75],   // Front Right
      [-0.98, 0.35, -0.75], // Rear Left
      [0.98, 0.35, -0.75],  // Rear Right
    ];

    wheelPositions.forEach(([x, y, z]) => {
      const tire = new THREE.Mesh(wheelGeo, wheelTireMat);
      tire.position.set(x, y, z);
      const rim = new THREE.Mesh(rimGeo, wheelRimMat);
      tire.add(rim);
      crawlerVehicleGroup.add(tire);
    });

    // Front CCTV Camera Turret & Optical Dome
    const turretGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.35, 18);
    const turret = new THREE.Mesh(turretGeo, cameraBodyMat);
    turret.position.set(0, 0.45, 1.18);
    turret.rotation.x = Math.PI / 2;
    crawlerVehicleGroup.add(turret);

    const lensGeo = new THREE.SphereGeometry(0.14, 16, 16);
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.position.set(0, 0.45, 1.34);
    crawlerVehicleGroup.add(lens);

    // Twin High-Intensity LED Headlights
    [-0.45, 0.45].forEach((x) => {
      const hlGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.12, 16);
      hlGeo.rotateX(Math.PI / 2);
      const hl = new THREE.Mesh(hlGeo, headlightLensMat);
      hl.position.set(x, 0.45, 1.18);
      crawlerVehicleGroup.add(hl);
    });

    // Top Rotary Whip Scrubbing Assembly
    const brushMastGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.5, 12);
    const brushMast = new THREE.Mesh(brushMastGeo, bronzeCouplingMat);
    brushMast.position.set(0, 0.9, 0.2);
    crawlerVehicleGroup.add(brushMast);

    const brushGeo = new THREE.SphereGeometry(0.32, 16, 16);
    brushGeo.scale(1.2, 0.6, 1.2);
    const brush = new THREE.Mesh(brushGeo, brushNylonMat);
    brush.position.set(0, 1.18, 0.2);
    crawlerVehicleGroup.add(brush);

    // Rear 50m Tether Cable Coupler
    const couplerGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.3, 14);
    couplerGeo.rotateX(Math.PI / 2);
    const coupler = new THREE.Mesh(couplerGeo, bronzeCouplingMat);
    coupler.position.set(0, 0.35, -1.22);
    crawlerVehicleGroup.add(coupler);

    // Initial 3D Rotation Angle
    crawlerVehicleGroup.rotation.y = Math.PI / 5;
    crawlerVehicleGroup.rotation.x = 0.1;

    // 4. Mouse / Touch Drag Interaction across full container
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotationY = Math.PI / 5;
    let targetRotationX = 0.1;
    let autoRotate = true;

    const handlePointerDown = (clientX, clientY) => {
      isDragging = true;
      autoRotate = false;
      setIsInteracting(true);
      prevMouseX = clientX;
      prevMouseY = clientY;
    };

    const handlePointerMove = (clientX, clientY) => {
      if (!isDragging) return;
      const deltaX = clientX - prevMouseX;
      const deltaY = clientY - prevMouseY;
      prevMouseX = clientX;
      prevMouseY = clientY;

      targetRotationY += deltaX * 0.009;
      targetRotationX += deltaY * 0.006;
      targetRotationX = Math.max(-0.45, Math.min(0.65, targetRotationX));
    };

    const handlePointerUp = () => {
      isDragging = false;
      setTimeout(() => {
        if (!isDragging) {
          autoRotate = true;
          setIsInteracting(false);
        }
      }, 3500);
    };

    const onMouseDown = (e) => handlePointerDown(e.clientX, e.clientY);
    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = () => handlePointerUp();

    const onTouchStart = (e) => {
      if (e.touches[0]) handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e) => {
      if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = () => handlePointerUp();

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // 5. Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate) {
        targetRotationY += 0.0035;
      }

      crawlerVehicleGroup.rotation.y += (targetRotationY - crawlerVehicleGroup.rotation.y) * 0.1;
      crawlerVehicleGroup.rotation.x += (targetRotationX - crawlerVehicleGroup.rotation.x) * 0.1;
      brush.rotation.y += 0.04;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive Resize Handler
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      updateOffsetPosition(w);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isFullHero]);

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      {/* 3D Canvas Mount Point */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="3D Robotic Crawler: Click & Drag to Rotate 360°"
      />

      {/* Floating 360° Drag Cue Pill */}
      <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-mono px-3.5 py-1.5 rounded-full border border-slate-700/80 pointer-events-none flex items-center gap-2 shadow-lg">
        <RotateCw className={`w-3.5 h-3.5 text-cyan-400 ${isInteracting ? 'animate-spin' : ''}`} />
        <span>360° 3D Robotic Crawler • Drag to Rotate</span>
      </div>
    </div>
  );
};

export default RoboticCrawler3DViewer;
