
import React from 'react';
import {Canvas, useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {Character} from './Character';

type Props = {frame: number};

const Building: React.FC<{
  position: [number, number, number];
  color: string;
  height: number;
}> = ({position, color, height}) => (
  <group position={position}>
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.8, height, 2.8]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>

    {Array.from({length: 3}).map((_, row) =>
      [-0.75, 0, 0.75].map((col) => (
        <mesh
          key={`${row}-${col}`}
          position={[col, 0.8 + row * 0.8, 1.405]}
        >
          <boxGeometry args={[0.35, 0.42, 0.025]} />
          <meshStandardMaterial
            color="#b9d8e8"
            emissive="#456b83"
            emissiveIntensity={0.15}
          />
        </mesh>
      )),
    )}
  </group>
);

const CameraRig: React.FC<{frame: number}> = ({frame}) => {
  useFrame(({camera}) => {
    const travel = Math.min(frame / 30, 5);

    camera.position.set(
      7 - travel * 0.12,
      5.2,
      9 - travel * 0.28,
    );

    camera.lookAt(0, 1.05, 0);
  });

  return null;
};

export const CinematicScene: React.FC<Props> = ({frame}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [7, 5.2, 9],
          fov: 42,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: false,
        }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
        onCreated={({gl}) => {
          gl.setClearColor(new THREE.Color('#91b9d8'));
        }}
      >
        <color attach="background" args={['#91b9d8']} />
        <fog attach="fog" args={['#91b9d8', 17, 34]} />

        <ambientLight intensity={1.15} />

        <directionalLight
          position={[5, 10, 6]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.03, 0]}
          receiveShadow
        >
          <planeGeometry args={[80, 80]} />
          <meshStandardMaterial color="#78936b" />
        </mesh>

        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.005, 0]}
        >
          <planeGeometry args={[5, 80]} />
          <meshStandardMaterial color="#44484d" roughness={1} />
        </mesh>

        {Array.from({length: 14}).map((_, i) => (
          <mesh
            key={i}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.018, -28 + i * 4]}
          >
            <planeGeometry args={[0.12, 2]} />
            <meshBasicMaterial color="#e9e4c9" />
          </mesh>
        ))}

        <Building position={[-4.5, 0, -3]} color="#d5a77f" height={4.5} />
        <Building position={[4.5, 0, -6]} color="#b9a0c9" height={6} />
        <Building position={[-4.5, 0, 5]} color="#c5c0a1" height={5.2} />
        <Building position={[4.5, 0, 5]} color="#d3a0a0" height={4} />

        <group position={[0, 0, 1.5]}>
          <Character
            frame={frame}
            x={Math.sin(frame * 0.025) * 0.35}
            z={0}
          />
        </group>

        <CameraRig frame={frame} />
      </Canvas>
    </div>
  );
};
