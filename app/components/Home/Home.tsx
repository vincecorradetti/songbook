import useSongQuery from "~/hooks/useSongQuery";
import SongCard from "../Song/SongCard";
import Button from "../Button/Button";
import "./Home.css";

export function Home() {
  const songs = useSongQuery("deftones", 4);

  return (
    <>
      <img src="/watermark--dashed.svg" alt="Songbook" className="watermark" />

      <ul>
        {songs &&
          songs.map(
            ({ trackId, trackName, artistName, albumCover, trackViewUrl }) => (
              <li key={trackId}>
                <SongCard
                  trackName={trackName}
                  artistName={artistName}
                  albumCover={albumCover}
                  trackViewUrl={trackViewUrl}
                />
              </li>
            ),
          )}
      </ul>

      <section aria-labelledby="songbook-title">
        <hgroup>
          <h1 id="songbook-title">
            <span className="sr-only">Songbook</span>
            Weekly social song discovery
          </h1>
          <p>Create a songbook, invite your friends, and log your songs.</p>
        </hgroup>

        <Button to="/log">Let's log your song</Button>
      </section>
    </>
  );
}
