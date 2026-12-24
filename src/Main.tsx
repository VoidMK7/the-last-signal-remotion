import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CinematicScene} from './scene/CinematicScene';

export const Main: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: '#91b9d8'}}>
      <CinematicScene frame={frame} />
      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 58,
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 2,
          textShadow: '0 3px 12px rgba(0,0,0,0.55)',
        }}
      >
        CINEMATIC ENGINE · DEMO 01
      </div>
    </AbsoluteFill>
  );
};
