import React, { useEffect, useRef, useContext } from 'react';
import { io } from 'socket.io-client';
import { AudioContext } from '../context/AudioContext';

const WebcamStream = ({ onFingerCount }) => {
  const canvasRef = useRef(null);
  const { volumeRef } = useContext(AudioContext);
  
  useEffect(() => {
    const socket = io('http://localhost:5000');
    
    socket.on('video_frame', (data) => {
      const { frame, fingerCount, landmarks } = data;
      
      if (onFingerCount) onFingerCount(fingerCount);
      
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // mirror the image if needed, but assuming opencv sends it mirrored
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(img, -canvas.width, 0, canvas.width, canvas.height);
        ctx.restore();
        
        const vol = volumeRef.current || 0;
        const pulseRatio = (vol / 255);
        const baseThickness = 2;
        const reactiveThickness = baseThickness + (pulseRatio * 8); 
        
        const pulseColor = `rgba(0, 255, 234, ${0.5 + pulseRatio * 0.5})`;
        
        if (landmarks && landmarks.length > 0) {
           landmarks.forEach(handData => {
             const points = handData.points;
             
             const drawConnect = (i, j) => {
               ctx.beginPath();
               // We mirror the X coordinate here because we mirrored the image
               ctx.moveTo((1 - points[i].x) * canvas.width, points[i].y * canvas.height);
               ctx.lineTo((1 - points[j].x) * canvas.width, points[j].y * canvas.height);
               ctx.strokeStyle = pulseColor;
               ctx.lineWidth = reactiveThickness;
               ctx.stroke();
               
               // add glowing effect for beat drop
               if (pulseRatio > 0.5) {
                  ctx.shadowBlur = pulseRatio * 20;
                  ctx.shadowColor = "cyan";
                  ctx.stroke();
                  ctx.shadowBlur = 0;
               }
             };

             // Draw connections
             drawConnect(0,1); drawConnect(1,2); drawConnect(2,3); drawConnect(3,4);
             drawConnect(0,5); drawConnect(5,6); drawConnect(6,7); drawConnect(7,8);
             drawConnect(5,9); drawConnect(9,10); drawConnect(10,11); drawConnect(11,12);
             drawConnect(9,13); drawConnect(13,14); drawConnect(14,15); drawConnect(15,16);
             drawConnect(13,17); drawConnect(0,17); drawConnect(17,18); drawConnect(18,19); drawConnect(19,20);
             
             // Draw joints (circles)
             points.forEach(pt => {
               ctx.beginPath();
               ctx.arc((1 - pt.x) * canvas.width, pt.y * canvas.height, reactiveThickness * 0.8, 0, 2 * Math.PI);
               ctx.fillStyle = '#ffffff';
               ctx.fill();
             });
           });
        }
      };
      img.src = frame;
    });

    return () => socket.disconnect();
  }, [onFingerCount]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: '8px' }}>
      <canvas 
        ref={canvasRef} 
        width={640} 
        height={480} 
        style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#000' }}
      />
      <div style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', zIndex: 10 }}>
        🔴 LIVE WEBCAM FEED (Mirrored)
      </div>
    </div>
  );
};

export default WebcamStream;
