import React from 'react';

type CharacterProps = {
  x?: number;
  z?: number;
  frame: number;
  shirtColor?: string;
  pantsColor?: string;
  skinColor?: string;
};

export const Character: React.FC<CharacterProps> = ({
  x = 0,
  z = 0,
  frame,
  shirtColor = '#e58b35',
  pantsColor = '#263b69',
  skinColor = '#d99b70',
}) => {
  const walk = Math.sin(frame * 0.13);
  const bob = Math.abs(Math.sin(frame * 0.13)) * 0.055;

  return (
    <group position={[x, bob, z]}>
      {/* Head */}
      <mesh position={[0, 1.72, 0]} castShadow>
        <boxGeometry args={[0.62, 0.62, 0.58]} />
        <meshStandardMaterial color={skinColor} roughness={0.85} />
      </mesh>
      {/* Hair */}
      <mesh position={[0, 2.05, -0.015]} castShadow>
        <boxGeometry args={[0.65, 0.18, 0.61]} />
        <meshStandardMaterial color="#29252a" roughness={1} />
      </mesh>
      {/* Eyes */}
      {[-0.15, 0.15].map((eyeX) => (
        <mesh key={eyeX} position={[eyeX, 1.78, 0.296]}>
          <boxGeometry args={[0.075, 0.075, 0.025]} />
          <meshStandardMaterial color="#171717" />
        </mesh>
      ))}
      {/* Torso */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <boxGeometry args={[0.78, 0.9, 0.42]} />
        <meshStandardMaterial color={shirtColor} roughness={0.9} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.49, 1.12, 0]} rotation={[0, 0, walk * 0.22]} castShadow>
        <boxGeometry args={[0.22, 0.78, 0.25]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      <mesh position={[0.49, 1.12, 0]} rotation={[0, 0, -walk * 0.22]} castShadow>
        <boxGeometry args={[0.22, 0.78, 0.25]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.2, 0.48, 0]} rotation={[walk * 0.28, 0, 0]} castShadow>
        <boxGeometry args={[0.29, 0.72, 0.32]} />
        <meshStandardMaterial color={pantsColor} />
      </mesh>
      <mesh position={[0.2, 0.48, 0]} rotation={[-walk * 0.28, 0, 0]} castShadow>
        <boxGeometry args={[0.29, 0.72, 0.32]} />
        <meshStandardMaterial color={pantsColor} />
      </mesh>
      {/* Shoes */}
      <mesh position={[-0.2, 0.1, 0.08]} castShadow>
        <boxGeometry args={[0.34, 0.18, 0.48]} />
        <meshStandardMaterial color="#242326" />
      </mesh>
      <mesh position={[0.2, 0.1, 0.08]} castShadow>
        <boxGeometry args={[0.34, 0.18, 0.48]} />
        <meshStandardMaterial color="#242326" />
      </mesh>
    </group>
  );
};
