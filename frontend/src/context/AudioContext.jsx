import React, { createContext, useState, useRef, useEffect } from 'react';

export const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const audioRef = useRef(null);
  const volumeRef = useRef(0);

  useEffect(() => {
    fetch('http://localhost:5000/api/playlist')
      .then(res => res.json())
      .then(data => setPlaylist(data.songs || []))
      .catch(err => console.error(err));
  }, []);

  const initAudio = () => {
    if (!audioContextRef.current && audioRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      const audioSource = audioContextRef.current.createMediaElementSource(audioRef.current);
      audioSource.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current.destination);
    }
    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  const getAudioData = () => {
    if (analyserRef.current && dataArrayRef.current) {
      analyserRef.current.getByteFrequencyData(dataArrayRef.current);
      let sum = 0;
      for (let i = 0; i < dataArrayRef.current.length; i++) {
        sum += dataArrayRef.current[i];
      }
      volumeRef.current = sum / dataArrayRef.current.length;
      return dataArrayRef.current;
    }
    return null;
  };

  const playSong = (index) => {
    if (!playlist.length) return;
    let newIndex = index;
    if (newIndex >= playlist.length) newIndex = 0;
    if (newIndex < 0) newIndex = playlist.length - 1;
    
    setCurrentIndex(newIndex);
    initAudio();
    audioRef.current.src = `http://localhost:5000/sounds/${playlist[newIndex]}`;
    audioRef.current.play().catch(e => console.log('Audio autoplay blocked', e));
    setIsPlaying(true);
  };

  const togglePlay = () => {
    initAudio();
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (!audioRef.current.src) {
        playSong(currentIndex);
      } else {
        audioRef.current.play().catch(e => console.log(e));
        setIsPlaying(true);
      }
    }
  };

  const skipNext = () => playSong(currentIndex + 1);
  const skipPrev = () => playSong(currentIndex - 1);

  return (
    <AudioContext.Provider value={{ 
      isPlaying, togglePlay, skipNext, skipPrev, 
      currentSong: playlist[currentIndex], 
      nextSong: playlist[(currentIndex + 1) % playlist.length],
      getAudioData, volumeRef 
    }}>
      <audio ref={audioRef} crossOrigin="anonymous" onEnded={skipNext} />
      {children}
    </AudioContext.Provider>
  );
};
