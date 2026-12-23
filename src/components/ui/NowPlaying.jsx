import { useEffect, useState } from "react";

/** Shows a single quiet line when something is playing on Spotify; renders nothing otherwise. */
const NowPlaying = ({ label }) => {
  const [song, setSong] = useState(null);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/now-playing");
        if (!res.ok) return;
        const data = await res.json();
        if (alive) setSong(data?.isPlaying ? data : null);
      } catch {
        /* the API is only available on the deployed site */
      }
    };
    load();
    const id = setInterval(load, 30_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  if (!song) return null;

  return (
    <a href={song.songUrl} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 transition-colors hover:text-fg">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
      <span className="truncate">
        {label} {song.title} — {song.artist}
      </span>
    </a>
  );
};

export default NowPlaying;
