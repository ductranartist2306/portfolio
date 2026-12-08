import React from 'react';
import { VideoCard } from './VideoCard';
import { S7Reviews } from './S7Reviews';

interface S6ContentCreatorProps {
  data: any;
  isActive?: boolean;
  reducedMotion?: boolean;
}

export const S6ContentCreator: React.FC<S6ContentCreatorProps> = ({
  data,
  isActive = true,
  reducedMotion = false,
}) => {
  return (
    <div
      className="portal-section relative h-full min-h-screen w-full overflow-y-auto px-6 pb-16 pt-32 text-white lg:px-16"
      data-slide-scroll
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="mb-3 block font-mono-tech text-sm font-bold uppercase tracking-widest text-[#00D9FF]">
            {data.subtitle}
          </span>
          <h2 className="font-title text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            {data.title}
          </h2>
        </div>
        <p className="max-w-xl font-body text-xs font-light text-[#B8C2CC] sm:text-sm">
          {data.description}
        </p>
      </div>

      <div
        data-showcase-focus
        className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {data.videos.map((video: any) => (
          <div
            key={video.id}
            className="mx-auto flex h-full w-full max-w-sm flex-col rounded-[28px] border border-[#00D9FF]/20 bg-[#141B24]/75 p-4 transition-colors hover:border-[#00D9FF] sm:p-5"
          >
            <VideoCard
              title={video.title}
              subtitle={video.subtitle}
              description={video.description}
              youtubeUrl={video.youtubeUrl}
              posterUrl={video.posterUrl}
              sourceAspectRatio={video.aspectRatio as any}
              playMode="click"
              isActive={isActive}
              reducedMotion={reducedMotion}
              className="flex h-full flex-col"
            />
          </div>
        ))}
      </div>

      <S7Reviews
        data={data.reviewSection}
        isActive={isActive}
        reducedMotion={reducedMotion}
      />
    </div>
  );
};
