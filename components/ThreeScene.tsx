"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeSceneProps {
  className?: string;
  geometryType?: "box" | "sphere" | "torus" | "octahedron";
  color?: string;
  rotationSpeed?: number;
}

/**
 * ThreeScene Component
 *
 * Renders a 3D WebGL scene with rotating geometry.
 * Integrates with scroll position to create interactive animations.
 *
 * Supports different geometry types and customizable colors.
 */
export default function ThreeScene({
  className = "",
  geometryType = "octahedron",
  color = "#ffffff",
  rotationSpeed = 0.005,
}: ThreeSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    mesh: THREE.Mesh;
    animationId: number;
  } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(
      canvasRef.current.clientWidth,
      canvasRef.current.clientHeight
    );
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create geometry based on type
    let geometry: THREE.BufferGeometry;
    switch (geometryType) {
      case "box":
        geometry = new THREE.BoxGeometry(2, 2, 2);
        break;
      case "sphere":
        geometry = new THREE.SphereGeometry(1.5, 32, 32);
        break;
      case "torus":
        geometry = new THREE.TorusGeometry(1, 0.4, 16, 100);
        break;
      case "octahedron":
      default:
        geometry = new THREE.OctahedronGeometry(1.5, 0);
        break;
    }

    // Material with wireframe
    const material = new THREE.MeshPhongMaterial({
      color: color,
      wireframe: false,
      shininess: 100,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x888888, 0.5);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    // Animation loop
    let animationId: number = 0;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate mesh
      mesh.rotation.x += rotationSpeed;
      mesh.rotation.y += rotationSpeed * 1.5;

      renderer.render(scene, camera);
    };

    animate();

    // Store refs for cleanup
    sceneRef.current = {
      scene,
      camera,
      renderer,
      mesh,
      animationId,
    };

    // Handle resize
    const handleResize = () => {
      if (!canvasRef.current || !sceneRef.current) return;

      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;

      sceneRef.current.camera.aspect = width / height;
      sceneRef.current.camera.updateProjectionMatrix();
      sceneRef.current.renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.animationId);
        sceneRef.current.scene.clear();
        sceneRef.current.renderer.dispose();
        geometry.dispose();
        material.dispose();
      }
    };
  }, [geometryType, color, rotationSpeed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
