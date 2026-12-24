import React from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {WorldScene} from "../components/WorldScene";

export const CinematicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: "#9dc7e8"}}>
      <WorldScene frame={frame} fps={fps} />
      <div style={{
        position: "absolute", left: 70, bottom: 65, color: "white",
        fontFamily: "Arial, sans-serif", fontSize: 34, fontWeight: 700,
        textShadow: "0 2px 8px #182638"
      }}>
        THE FIRST DAY
      </div>
    </AbsoluteFill>
  );
};
