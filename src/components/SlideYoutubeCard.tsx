import React from 'react';
import { YoutubeVideoEmbed } from '../types/chapterDeck';
import { ExternalLink, PlayCircle } from 'lucide-react';

interface SlideYoutubeCardProps {
  video: YoutubeVideoEmbed;
  className?: string;
  compact?: boolean;
}

export const SlideYoutubeCard: React.FC<SlideYoutubeCardProps> = ({
  video,
  className = '',
  compact = false
}) => {
  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}${
    video.startSeconds ? `&t=${video.startSeconds}s` : ''
  }`;
  const embedUrl = `https://www.youtube.com/embed/${video.videoId}?rel=0${
    video.startSeconds ? `&start=${video.startSeconds}` : ''
  }`;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      className={`w-full rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-950 text-white shadow-xl flex flex-col ${className}`}
    >
      <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-rose-600/20 border border-rose-500/40 text-rose-400 text-[18px] font-bold shrink-0">
            <PlayCircle className="w-4 h-4" />
            <span>YouTube</span>
          </span>
          {video.channel && (
            <span className="text-[18px] font-semibold text-amber-300 truncate">
              {video.channel}
            </span>
          )}
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[18px] font-semibold text-sky-300 hover:text-sky-200 transition-colors shrink-0"
          title="Open video in a new YouTube tab"
        >
          <span>Open</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className={`relative w-full aspect-video bg-black ${compact ? 'max-h-[210px]' : ''}`}>
        <iframe
          src={embedUrl}
          title={video.title}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <div className="px-3.5 py-2.5 bg-slate-900/95 border-t border-slate-800 space-y-1">
        <div className="text-[19px] font-bold text-slate-100 leading-snug line-clamp-1">
          {video.title}
        </div>
        {video.topicNote && (
          <p className="text-[18px] text-slate-300 leading-snug line-clamp-2">
            {video.topicNote}
          </p>
        )}
      </div>
    </div>
  );
};
