import { MovieList } from '../components/MovieList';
import { useWatchList } from '../context/WatchListContext';

export function WatchListPage() {
   const { watchList } = useWatchList();

   return <MovieList movies={watchList} />;
}
