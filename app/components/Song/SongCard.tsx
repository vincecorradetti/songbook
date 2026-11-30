import type { Song } from "~/types";
import "./SongCard.css";

type SongCardType = "default" | "compact";
type SongProps = Pick<
  Song,
  "trackName" | "artistName" | "albumCover" | "trackViewUrl"
> & {
  type?: SongCardType;
};

export default function SongCard({
  trackName,
  artistName,
  albumCover,
  trackViewUrl,
  type = "default",
}: SongProps) {
  return (
    <article className={`song-card song-card--${type}`}>
      <a href={trackViewUrl} target="_blank" rel="noopener noreferrer">
        <img src={albumCover} className="album-cover" alt={trackName} />

        <footer className="metadata">
          {type === "default" && (
            <img
              src="/avatar--default.jpg"
              alt=""
              aria-hidden="true"
              width="60"
              height="60"
              className="avatar"
            />
          )}
          <p className="track-name">{trackName}</p>
          <p className="artist-name">{artistName}</p>
        </footer>
      </a>
    </article>
  );
}
