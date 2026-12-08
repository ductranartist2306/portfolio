import React from 'react';
import { getPortfolioBackgroundSource } from '../lib/portfolioUi';

interface GoldenPortalBackgroundProps {
  currentSlide: number;
  reducedMotion: boolean;
}

export const GoldenPortalBackground: React.FC<GoldenPortalBackgroundProps> = ({
  currentSlide,
  reducedMotion,
}) => {
  const backgroundSource = getPortfolioBackgroundSource(import.meta.env.BASE_URL, currentSlide);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#130c08]"
      data-testid="golden-portal-background"
      data-background-slide-index={currentSlide}
    >
      <div
        className={`absolute -inset-[3%] bg-cover bg-left md:bg-center opacity-95 ${
          reducedMotion ? '' : 'animate-portal-drift'
        }`}
        style={{
          backgroundImage: `url("${backgroundSource}")`,
          filter: 'blur(var(--portfolio-background-blur)) brightness(1.35)',
          transform: 'scale(1.04)',
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(255,201,103,0.03),rgba(12,7,5,0.08)_48%,rgba(0,0,0,0.25)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/30" />
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-soft-light"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18) 0 0.7px, transparent 0.8px 3px)',
        }}
      />
    </div>
  );
};
