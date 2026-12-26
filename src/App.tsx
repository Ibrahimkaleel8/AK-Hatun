import React, { useEffect, useRef, useState } from 'react';
import { CoverScreen } from './components/CoverScreen';
import { ScrapbookPage } from './components/ScrapbookPage';
import { birthdayConfig } from './config/birthday';
import { musicBox } from './utils/musicBox';

export const App: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.title = birthdayConfig.pageTitle;
    return () => {
      musicBox.stop();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const startAudio = () => {
    if (birthdayConfig.cassette.audioUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio(birthdayConfig.cassette.audioUrl);
        audioRef.current.loop = true;
      }
      void audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }

    musicBox.start(() => setIsPlaying(false));
    setIsPlaying(true);
  };

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    musicBox.stop();
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      startAudio();
    }
  };

  const handleOpenEnvelope = () => {
    setOpened(true);
  };

  const handleReplayCover = () => {
    pauseAudio();
    setOpened(false);
  };

  return opened ? (
    <ScrapbookPage
      config={birthdayConfig}
      isPlaying={isPlaying}
      onToggleMusic={toggleMusic}
      onReplayCover={handleReplayCover}
    />
  ) : (
    <CoverScreen config={birthdayConfig} onStartAudio={startAudio} onOpen={handleOpenEnvelope} />
  );
};

export default App;
