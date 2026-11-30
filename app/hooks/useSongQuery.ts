import { useQuery } from "@tanstack/react-query";
import type { Song } from "~/types";

type SearchResult = {
  resultCount: number;
  results: Song[];
};

async function fetchSearchResults(
  searchTerm: string | null,
  limit: number,
): Promise<SearchResult> {
  if (!searchTerm) throw new Error("Search term is missing");

  const url = `https://itunes.apple.com/search?term=${searchTerm}&media=music&entity=song&limit=${limit}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Couldn't fetch songs");
  return response.json();
}

function transformSearchResults({ results }: SearchResult) {
  return results.map((song) => ({
    ...song,
    albumCover: song.artworkUrl100.replace("100x100", "500x500"),
  }));
}

/* We could potentially optimize `queryFn` with `select` option
 * but it's not worth the effort at the moment.
 * See: https://tkdodo.eu/blog/react-query-data-transformations
 */
export default function useSongQuery(searchTerm: string | null, limit = 25) {
  const { data } = useQuery({
    queryKey: ["songs", searchTerm, limit],
    queryFn: () =>
      fetchSearchResults(searchTerm, limit).then(transformSearchResults),
    staleTime: 1000 * 60 * 5,
  });

  return data;
}
