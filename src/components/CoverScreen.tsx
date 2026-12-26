import React, { useState } from 'react';
import { BirthdayConfig } from '../config/birthday';
import { GinghamHeart, RetroCamera, RoseBouquet } from './ScrapbookArt';

interface CoverScreenProps {
  config: BirthdayConfig;
  onStartAudio: () => void;
  onOpen: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({ config, onStartAudio, onOpen }) => {
  const [isLeaving, setIsLeaving] = useState(false);

  const handleOpen = () => {
    if (isLeaving) return;
    onStartAudio();
    setIsLeaving(true);
    window.setTimeout(() => {
      onOpen();
    }, 520);
  };

  return (
    <main className={`cover-screen ${isLeaving ? 'is-leaving' : ''}`}>
      <button
        type="button"
        className="cover-stage"
        onClick={handleOpen}
        aria-label="Open your birthday love note"
      >
        <RetroCamera className="cover-camera" />

        <div className="envelope-wrap">
          <div className="envelope-flap" />
          <div className="envelope-back" />

          <div className="envelope-card">
            <h1 className="envelope-card-title">{config.coverGreeting}</h1>
            <div className="card-mini-hearts" aria-hidden="true">
              <span className="tiny-red-heart">♥</span>
              <span className="tiny-red-heart">♥</span>
              <GinghamHeart className="card-gingham-heart" />
            </div>
          </div>

          <div className="envelope-pocket" />
        </div>

        <RoseBouquet className="cover-bouquet" />
      </button>

      <button type="button" className="cover-cta" onClick={handleOpen}>
        {config.coverCta}
      </button>
    </main>
  );
};
