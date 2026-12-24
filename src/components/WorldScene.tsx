import React, {useLayoutEffect, useRef} from "react";
import * as THREE from "three";

type Props = {frame: number; fps: number};

export const WorldScene: React.FC<Props> = ({frame, fps}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    boy: THREE.Group;
    sun: THREE.DirectionalLight;
  } | null>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#9dc7e8");
    scene.fog = new THREE.Fog("#9dc7e8", 22, 65);

    const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 150);
    camera.position.set(0, 5.2, 13);
    camera.lookAt(0, 1.5, 0);

    const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false, preserveDrawingBuffer: true});
    renderer.setPixelRatio(1);
    renderer.setSize(1920, 1080, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    scene.add(new THREE.HemisphereLight("#e5f3ff", "#526078", 2.0));
    const sun = new THREE.DirectionalLight("#fff0d2", 3.0);
    sun.position.set(-5, 10, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({color: "#657d55", roughness: 1})
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.03;
    ground.receiveShadow = true;
    scene.add(ground);

    // Simple street and sidewalks establish depth in the sample environment.
    const road = new THREE.Mesh(new THREE.BoxGeometry(12, 0.08, 45), new THREE.MeshStandardMaterial({color:"#343a43"}));
    road.position.set(0, 0.02, -10);
    road.receiveShadow = true;
    scene.add(road);
    for (let i = -3; i <= 3; i++) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 1.8), new THREE.MeshStandardMaterial({color:"#f4e7b0"}));
      dash.position.set(0, 0.075, i * 5 - 10);
      scene.add(dash);
    }

    // Background buildings: intentionally simple placeholder geometry.
    const buildingColors = ["#b7a28c", "#8296a9", "#c7b9a1", "#8d9b86"];
    for (let i = 0; i < 10; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const h = 3 + (i % 4) * 1.1;
      const building = new THREE.Mesh(
        new THREE.BoxGeometry(3.1, h, 3.4),
        new THREE.MeshStandardMaterial({color: buildingColors[i % buildingColors.length], roughness: 0.9})
      );
      building.position.set(side * (8 + (i % 3) * 1.2), h / 2, -22 + i * 3.5);
      building.castShadow = true;
      building.receiveShadow = true;
      scene.add(building);
    }

    const boy = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({color:"#c88e68", roughness:0.85});
    const shirt = new THREE.MeshStandardMaterial({color:"#e1a13c", roughness:0.9});
    const pants = new THREE.MeshStandardMaterial({color:"#344b70", roughness:0.9});
    const dark = new THREE.MeshStandardMaterial({color:"#292b31", roughness:0.8});
    const makeBox = (w:number,h:number,d:number,mat:THREE.Material,x:number,y:number,z:number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat);
      m.position.set(x,y,z); m.castShadow = true; m.receiveShadow = true; boy.add(m); return m;
    };
    makeBox(0.95, 1.05, 0.48, shirt, 0, 1.75, 0);
    makeBox(0.72, 0.72, 0.68, skin, 0, 2.68, 0);
    makeBox(0.76, 0.22, 0.72, dark, 0, 3.08, 0);
    // Eyes and mouth face the camera (positive Z).
    makeBox(0.09, 0.09, 0.035, dark, -0.19, 2.76, 0.355);
    makeBox(0.09, 0.09, 0.035, dark, 0.19, 2.76, 0.355);
    makeBox(0.2, 0.035, 0.035, dark, 0, 2.52, 0.36);
    const leftLeg = makeBox(0.34, 0.85, 0.38, pants, -0.24, 0.88, 0);
    const rightLeg = makeBox(0.34, 0.85, 0.38, pants, 0.24, 0.88, 0);
    const leftArm = makeBox(0.28, 0.9, 0.34, skin, -0.63, 1.77, 0);
    const rightArm = makeBox(0.28, 0.9, 0.34, skin, 0.63, 1.77, 0);
    boy.position.set(-1.1, 0, 1.0);
    scene.add(boy);

    engineRef.current = {renderer, scene, camera, boy, sun};
    return () => {
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      engineRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const t = frame / fps;
    const {boy, camera, renderer, scene} = engine;
    // Deterministic motion: Remotion controls every frame; no free-running timer.
    boy.position.x = -1.1 + Math.min(t * 0.55, 1.8);
    boy.position.y = Math.abs(Math.sin(t * 7)) * 0.045;
    const swing = Math.sin(t * 7) * 0.38;
    const legs = boy.children.filter((child) => child instanceof THREE.Mesh);
    if (legs.length >= 10) {
      legs[6].rotation.x = swing;
      legs[7].rotation.x = -swing;
      legs[8].rotation.x = -swing * 0.65;
      legs[9].rotation.x = swing * 0.65;
    }
    camera.position.x = Math.sin(t * 0.18) * 0.45;
    camera.position.z = 13 - Math.min(t * 0.05, 0.5);
    camera.lookAt(boy.position.x * 0.25, 1.55, 0);
    renderer.render(scene, camera);
  }, [frame, fps]);

  return <canvas ref={canvasRef} style={{width:"100%",height:"100%",display:"block"}} />;
};
