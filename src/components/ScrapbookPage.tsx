import React, { useEffect, useState } from 'react';
import { BirthdayConfig } from '../config/birthday';
import {
  BirthdayCupcake,
  CassetteTape,
  GinghamHeart,
  RibbonBow,
  StickerStar,
  TeddyBears,
} from './ScrapbookArt';
import { ScrollReveal } from './ScrollReveal';

interface ScrapbookPageProps {
  config: BirthdayConfig;
  isPlaying: boolean;
  onToggleMusic: () => void;
  onReplayCover: () => void;
}

export const ScrapbookPage: React.FC<ScrapbookPageProps> = ({
  config,
  isPlaying,
  onToggleMusic,
  onReplayCover,
}) => {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const handleScroll = () => {
      const scrolled =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (scrolled > 40) {
        setShowScrollHint(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollDown = () => {
    setShowScrollHint(false);
    window.scrollBy({ top: Math.round(window.innerHeight * 0.72), behavior: 'smooth' });
  };

  return (
    <>
      <button
        type="button"
        className={`floating-music-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={onToggleMusic}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="floating-music-icon" aria-hidden="true">
          {isPlaying ? '♪' : '▶'}
        </span>
        <span>{isPlaying ? 'Playing' : 'Play song'}</span>
      </button>

      {showScrollHint && (
        <button
          type="button"
          className="scroll-hint"
          onClick={handleScrollDown}
          aria-label="Scroll down to read more"
        >
          <span>scroll down for more ♡</span>
          <svg
            className="scroll-hint-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
        </button>
      )}

      <main className="scrapbook-page">

      {/* SECTION 1: OPEN 3-RING BINDER */}
      <section className="binder-section" aria-label="Birthday notebook">
        <ScrollReveal variant="scale" className="reveal-full">
          <div className="binder-spread">
            <div className="binder-rings" aria-hidden="true">
              {[0, 1, 2].map((idx) => (
                <div className="binder-ring" key={idx}>
                  <span className="binder-hole" />
                  <span className="binder-metal" />
                  <span className="binder-hole" />
                </div>
              ))}
            </div>

            <div className="binder-page">
              <ScrollReveal variant="up" delay={140}>
                <div className="age-header">
                  <span className="age-number">{config.age}</span>
                  <BirthdayCupcake className="age-cupcake" />
                </div>
                <p className="binder-note">{config.notebookGreeting}</p>
              </ScrollReveal>
            </div>

            <div className="binder-page">
              <ScrollReveal variant="scale" delay={260}>
                <div className="favorite-frame-wrap">
                  <span className="favorite-top-label">{config.notebookPhoto.topLabel}</span>
                  <GinghamHeart className="favorite-heart-sticker" />

                  <div className="favorite-stripes">
                    <div className="favorite-photo-inner">
                      <img
                        src={config.notebookPhoto.src}
                        alt={config.notebookPhoto.alt}
                        className="favorite-photo"
                        onClick={() =>
                          setLightbox({
                            src: config.notebookPhoto.src,
                            alt: config.notebookPhoto.alt,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="favorite-stars" aria-hidden="true">
                    <StickerStar className="favorite-star-sm" color="#d2d4d8" />
                    <StickerStar className="favorite-star-lg" color="#c4c7cd" />
                  </div>

                  <p className="favorite-caption">{config.notebookPhoto.bottomCaption}</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 2: OPEN ENVELOPE PHOTO + LOVE NOTE */}
      <section className="split-section" aria-label="First love note">
        <ScrollReveal variant="left">
          <div className="mini-envelope-card">
            <div className="mini-env-flap">
              <span className="mini-env-flap-heart" aria-hidden="true">
                ♡
              </span>
            </div>
            <div className="mini-env-back" />
            <div className="mini-env-photo-wrap">
              <img
                src={config.envelopeSection.photo}
                alt={config.envelopeSection.alt}
                className="mini-env-photo"
                onClick={() =>
                  setLightbox({
                    src: config.envelopeSection.photo,
                    alt: config.envelopeSection.alt,
                  })
                }
              />
            </div>
            <div className="mini-env-pocket" />
          </div>
        </ScrollReveal>

        <ScrollReveal variant="right" delay={140}>
          <p className="love-note-text">{config.envelopeSection.message}</p>
        </ScrollReveal>
      </section>

      {/* SECTION 3: LOVE NOTE + TAPED POLAROID */}
      <section className="split-section reverse" aria-label="Second love note">
        <ScrollReveal variant="left" delay={100}>
          <p className="love-note-text">{config.tapedSection.message}</p>
        </ScrollReveal>

        <ScrollReveal variant="right" delay={180} className="taped-polaroid-slot">
          <div className="taped-polaroid">
            <span className="masking-tape top-right" aria-hidden="true" />
            <span className="masking-tape bottom-left" aria-hidden="true" />
            <StickerStar className="taped-red-star" color="#d92b38" />
            <img
              src={config.tapedSection.photo}
              alt={config.tapedSection.alt}
              className="taped-photo"
              onClick={() =>
                setLightbox({
                  src: config.tapedSection.photo,
                  alt: config.tapedSection.alt,
                })
              }
            />
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 4: 35MM FILMSTRIP GALLERY */}
      <section className="filmstrip-section" aria-label="Memory filmstrip">
        <ScrollReveal variant="up">
          <RibbonBow className="filmstrip-ribbon" color="#fff6f4" />
          <StickerStar className="filmstrip-star" color="#f3c63f" />

          <div className="filmstrip-track">
            <div className="filmstrip-sprockets" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => (
                <span className="sprocket-hole" key={`top-${i}`} />
              ))}
            </div>

            <div className="filmstrip-frames">
              {config.filmstripPhotos.map((photo, idx) => (
                <ScrollReveal
                  key={idx}
                  variant="scale"
                  delay={idx * 90}
                  threshold={0.08}
                  className="filmstrip-frame"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="filmstrip-photo"
                    onClick={() => setLightbox(photo)}
                  />
                  <span className="filmstrip-code">{idx + 1}A</span>
                </ScrollReveal>
              ))}
            </div>

            <div className="filmstrip-sprockets" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => (
                <span className="sprocket-hole" key={`bot-${i}`} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 5: POSTAGE STAMP LETTER + POLAROID + CASSETTE */}
      <section className="closing-section" aria-label="Closing birthday letter">
        <ScrollReveal variant="up" className="closing-composition">
          <div className="stamp-card">
            <RibbonBow className="stamp-ribbon" color="#c92935" />
            <StickerStar className="stamp-star-1" color="#e8b84b" />
            <StickerStar className="stamp-star-2" color="#e8b84b" />

            <p className="stamp-text">{config.closingSection.message}</p>

            <TeddyBears className="stamp-teddies" />
          </div>

          <ScrollReveal variant="right" delay={180} className="closing-polaroid">
            <GinghamHeart className="closing-heart-sticker" />
            <img
              src={config.closingSection.photo}
              alt={config.closingSection.alt}
              className="closing-photo"
              onClick={() =>
                setLightbox({
                  src: config.closingSection.photo,
                  alt: config.closingSection.alt,
                })
              }
            />
          </ScrollReveal>

          <button
            type="button"
            className="cassette-player"
            onClick={onToggleMusic}
            aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
          >
            <CassetteTape
              className="cassette-svg"
              label={config.cassette.label}
              isPlaying={isPlaying}
            />
            <span className={`music-notes ${isPlaying ? 'playing' : ''}`} aria-hidden="true">
              ♪ ♫
            </span>
            <span className="cassette-cta">
              {isPlaying ? 'playing ♪ (pause)' : config.cassette.cta}
            </span>
          </button>
        </ScrollReveal>
      </section>

      <ScrollReveal variant="fade" delay={120}>
        <footer className="scrapbook-footer">
          {config.cassette.playlistUrl && (
            <a
              href={config.cassette.playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="playlist-link"
            >
              Open our birthday playlist ♫
            </a>
          )}
          <button type="button" className="replay-btn" onClick={onReplayCover}>
            ✉ Replay envelope
          </button>
        </footer>
      </ScrollReveal>

      </main>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p className="lightbox-caption">{lightbox.alt}</p>
          </div>
        </div>
      )}
    </>
  );
};
