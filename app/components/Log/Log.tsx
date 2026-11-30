import { useAppSelector, useAppDispatch } from "~/store/hooks";
import { update } from "~/store/logHistorySlice";
import { useSearchParams } from "react-router";
import useSongQuery from "~/hooks/useSongQuery";
import type { Song } from "~/types";
import Search from "../Search/Search";
import SongCard from "../Song/SongCard";
import "./Log.css";

type Search = {
  searchTerm: string;
  searchParams: URLSearchParams;
};

export function Log() {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q");
  const searchResultsLimit = 26;
  const logHistory = useAppSelector((state) => state.logHistory.value);
  const dispatch = useAppDispatch();

  const handleSongClick = (trackName: Song["trackName"]) => {
    dispatch(update(trackName));
    console.log(logHistory);
  }

  // Hooks can only be called at the top level of a component or another hook
  const songs = useSongQuery(searchTerm, searchResultsLimit);
  return (
    <>
      <hgroup>
        <h1 id="log-title">{`Hey, {user}`}</h1>
        <p>Let's log your song for today</p>
      </hgroup>

      <section className="itunes-app" aria-label="Search for iTunes songs">
        <aside>
          <Search />
        </aside>

        <section
          className="results-section"
          aria-labelledby="search-results-title"
        >
          <h3 id="search-results-title">Top results for {searchTerm}</h3>

          <ol className="results">
            {songs &&
              songs.map(
                ({
                  trackId,
                  trackName,
                  artistName,
                  artworkUrl60,
                  trackViewUrl,
                }) => (
                  <li key={trackId}>
                    <button onClick={() => handleSongClick(trackName)}>
                      <SongCard
                        trackName={trackName}
                        artistName={artistName}
                        albumCover={artworkUrl60}
                        trackViewUrl={trackViewUrl}
                        type="compact"
                      />
                    </button>
                  </li>
                ),
              )}
          </ol>
        </section>
      </section>
    </>
  );
}
