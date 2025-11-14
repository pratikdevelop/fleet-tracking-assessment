
import React, { useState, useEffect, useRef } from 'react';

interface AudioPlayerProps {
  file: File | null;
  onTimeUpdate: (time: number) => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ file, onTimeUpdate }) => {
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioSrc(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    }
  }, [file]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      onTimeUpdate(audio.currentTime);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [onTimeUpdate]);

  if (!audioSrc) return null;

  return (
    <audio
      ref={audioRef}
      src={audioSrc}
      controls
      className="w-full"
      aria-label="Sales call audio player"
    />
  );
};
