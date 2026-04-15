import React, { useContext, useEffect, useRef, useState } from 'react';
import { AudioContext } from '../context/AudioContext';
import WebcamStream from '../components/WebcamStream';
import { Play, Pause, SkipForward, SkipBack, Circle } from 'lucide-react';

const Dashboard = () => {
  const { isPlaying, togglePlay, skipNext, skipPrev, currentSong, nextSong, getAudioData } = useContext(AudioContext);
  const [fingerCount, setFingerCount] = useState(0);
  const debounceRef = useRef(0);
  const canvasRef = useRef(null);

  // Debounced Gesture Logic
  useEffect(() => {
    const handAction = (fc) => {
      const now = Date.now();
      if (now - debounceRef.current < 1500) return; // 1.5s debounce

      if (fc === 1 && !isPlaying) {
        togglePlay();
        debounceRef.current = now;
      } else if (fc === 2 && isPlaying) {
        togglePlay();
        debounceRef.current = now;
      } else if (fc === 3) {
        skipNext();
        debounceRef.current = now;
      } else if (fc === 4) {
        skipPrev();
        debounceRef.current = now;
      }
    };
    
    if (fingerCount > 0) {
      handAction(fingerCount);
    }
  }, [fingerCount, isPlaying, togglePlay, skipNext, skipPrev]);

  // Retro Oscilloscope Logic
  useEffect(() => {
    let animationId;
    const renderOscilloscope = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const data = getAudioData();
      
      // Paint black bg
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; // slight trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (data) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#00ffcc';
        ctx.beginPath();

        const sliceWidth = canvas.width * 1.0 / data.length;
        let x = 0;

        for (let i = 0; i < data.length; i++) {
          const v = data[i] / 128.0; // max val is 255 so ~2 is max 
          const y = v * (canvas.height / 2);

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          x += sliceWidth;
        }
        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(renderOscilloscope);
    };

    renderOscilloscope();
    return () => cancelAnimationFrame(animationId);
  }, [getAudioData]);

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Top Banner Row */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>🟢 Spotify Connected</h2>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div>
            <p style={{ opacity: 0.7, fontSize: '0.8rem', margin: 0, paddingBottom: '0.2rem' }}>Currently Detected</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{fingerCount} Fingers</h3>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', flex: 1 }}>
        
        {/* Left: Video */}
        <div className="glass-panel" style={{ padding: 0, display: 'flex', flexWrap: 'wrap' }}>
          <WebcamStream onFingerCount={setFingerCount} />
        </div>

        {/* Right: Music Player */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3>Now Playing</h3>
          
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '8px', marginTop: '1.5rem', textAlign: 'center', flex: 1 }}>
            <div style={{ width: '120px', height: '120px', background: 'var(--accent-color)', margin: '0 auto 1.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px var(--glass-border)' }}>
              <Circle size={50} color="#fff" />
            </div>
            
            <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{currentSong || 'No Track Selected'}</h4>
            <p style={{ opacity: 0.7, fontSize: '0.9rem', marginBottom: '1.5rem' }}>Up Next: {nextSong || 'End of Queue'}</p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button className="btn" onClick={skipPrev} style={{ padding: '0.5rem 1rem' }}><SkipBack size={20} /></button>
              <button className="btn" onClick={togglePlay} style={{ padding: '0.5rem 1rem' }}>
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              <button className="btn" onClick={skipNext} style={{ padding: '0.5rem 1rem' }}><SkipForward size={20} /></button>
            </div>
            
            <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '2rem' }}>
              Gestures: 1 (Play), 2 (Pause), 3 (Next), 4 (Prev)
            </p>
          </div>
        </div>
      </div>

      {/* Bottom: Oscilloscope */}
      <div className="glass-panel" style={{ height: '120px', padding: 0 }}>
        <canvas ref={canvasRef} width={800} height={120} style={{ width: '100%', height: '100%', display: 'block', borderRadius: '16px' }} />
      </div>

    </div>
  );
};

export default Dashboard;
