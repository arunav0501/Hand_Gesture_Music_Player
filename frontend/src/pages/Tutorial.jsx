import React, { useState, useEffect, useRef } from 'react';
import WebcamStream from '../components/WebcamStream';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GhostHand = ({ pose }) => {
  const group = useRef();
  
  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.01;
      group.current.rotation.x = Math.sin(Date.now() / 1000) * 0.1;
    }
  });

  const baseColor = "cyan";
  const activeColor = "lime";

  return (
    <group ref={group} scale={1.5}>
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[1, 1.5, 0.5]} />
        <meshStandardMaterial color={baseColor} transparent opacity={0.3} />
      </mesh>
      
      {/* Index Finger (always up for 1,2,3,4) */}
      <mesh position={[-0.3, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1]} />
        <meshStandardMaterial color={pose >= 1 ? activeColor : baseColor} transparent opacity={0.5} />
      </mesh>
      
      {/* Middle Finger (up for 2,3,4) */}
      <mesh position={[-0.1, 0.6, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1.2]} />
        <meshStandardMaterial color={pose >= 2 ? activeColor : baseColor} transparent opacity={pose >= 2 ? 0.8 : 0.3} />
      </mesh>

      {/* Ring Finger (up for 3,4) */}
      <mesh position={[0.1, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1.1]} />
        <meshStandardMaterial color={pose >= 3 ? activeColor : baseColor} transparent opacity={pose >= 3 ? 0.8 : 0.3} />
      </mesh>
      
      {/* Pinky (up for 4) */}
      <mesh position={[0.3, 0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.9]} />
        <meshStandardMaterial color={pose >= 4 ? activeColor : baseColor} transparent opacity={pose >= 4 ? 0.8 : 0.3} />
      </mesh>
    </group>
  );
};

const Tutorial = () => {
  const [userFingerCount, setUserFingerCount] = useState(0);
  const [targetPose, setTargetPose] = useState(1);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (userFingerCount === targetPose && userFingerCount > 0) {
      setSuccess(true);
      const timer = setTimeout(() => {
        setSuccess(false);
        setTargetPose(prev => prev < 4 ? prev + 1 : 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [userFingerCount, targetPose]);

  return (
    <div className="page-container">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h2>Interactive Tutorial</h2>
        <p style={{ opacity: 0.8, marginBottom: '2rem' }}>Match the glowing 3D ghost hand to learn the controls.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '2rem', height: '400px' }}>
          
          <div className="glass-panel" style={{ padding: 0, position: 'relative', overflow: 'hidden' }}>
            <WebcamStream onFingerCount={setUserFingerCount} />
          </div>

          <div className="glass-panel" style={{ position: 'relative', background: success ? 'rgba(0, 255, 0, 0.2)' : 'rgba(0,0,0,0.3)', transition: 'background 0.5s', overflow: 'hidden' }}>
            <h3 style={{ position: 'absolute', top: '10px', width: '100%', zIndex: 10 }}>
              {success ? "✅ PERFECT!" : "Match this pose:"} <br />
              <span style={{ fontSize: '1.5rem', color: 'var(--accent-color)' }}>{targetPose} Fingers</span>
            </h3>
            <Canvas camera={{ position: [0, 0, 5] }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} />
              <GhostHand pose={targetPose} />
            </Canvas>
          </div>

        </div>

        <div style={{ marginTop: '2rem' }}>
          <p>You are showing: <strong>{userFingerCount}</strong> fingers</p>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
