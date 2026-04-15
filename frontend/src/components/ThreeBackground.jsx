import React, { useRef, useContext } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { ThemeContext } from '../context/ThemeContext';
import * as THREE from 'three';

const ParticleSystem = () => {
  const { theme, getAccentColor } = useContext(ThemeContext);
  const starsRef = useRef();

  useFrame(({ clock }) => {
    if (starsRef.current) {
      // Rotate the stars slowly. We can speed this up later with audio analysis!
      starsRef.current.rotation.y = clock.getElapsedTime() * 0.05;
      starsRef.current.rotation.x = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <Stars 
      ref={starsRef}
      radius={100} 
      depth={50} 
      count={5000} 
      factor={4} 
      saturation={0} 
      fade 
      speed={1} 
    />
  );
};

const ThreeBackground = () => {
  return (
    <div className="three-bg-container">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.5} />
        <ParticleSystem />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
