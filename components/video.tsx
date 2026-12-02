"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video as VideoData } from "@/lib/content";

/**
 * Vidéo YouTube en mode « confidentialité renforcée » (youtube-nocookie.com).
 * Rien n'est chargé depuis YouTube tant que la personne n'a pas cliqué.
 */
export function Video({ video }: { video: VideoData }) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-prune-900">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="on-dark group absolute inset-0 flex flex-col items-start justify-end gap-4 p-6 text-left text-white sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute right-6 top-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-abricot text-nuit transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20"
            >
              <Play size={30} className="translate-x-0.5" fill="currentColor" />
            </span>
            <span className="text-[0.9rem] text-white/70">Vidéo de {video.author}</span>
            <span className="max-w-[24ch] font-semiwide text-[1.35rem] font-bold leading-tight sm:text-[1.7rem]">
              {video.title}
            </span>
            <span className="sr-only">Lancer la vidéo</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[0.88rem] text-gris">
        {video.note ? `${video.note} ` : ""}La vidéo se charge depuis YouTube seulement quand tu cliques.{" "}
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="link">
          Voir sur YouTube
        </a>
      </figcaption>
    </figure>
  );
}
