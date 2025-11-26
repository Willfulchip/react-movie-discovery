import { useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useWatchList } from '../context/WatchListContext';
import { useCallback } from 'react';

export function DetailPage() {
   const { movieId } = useParams();
   const {
      data: movie,
      isLoading,
      error,
   } = useFetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`);

   const { watchList, addMovie, removeMovie } = useWatchList();

   const storedMovie = watchList.find((item) => item.id === Number(movieId));
   const isStored = !!storedMovie;

   const handleAddMovie = useCallback(() => {
      addMovie(movie);
   }, [addMovie, movie]);

   const handleRemoveMovie = useCallback(() => {
      removeMovie(movie.id);
   }, [removeMovie, movie.id]);

   if (isLoading) {
      return (
         <div>
            <h2 style={{ fontSize: '2rem' }}>Loading...</h2>
         </div>
      );
   }

   if (error) {
      return (
         <div>
            <h2 style={{ color: 'red' }}>Can't not fetch Moive</h2>
         </div>
      );
   }

   if (!movie) {
      return null;
   }

   const homepage = movie?.homepage || '';
   const imdbId = movie?.imdb_id || '';

   return (
      <div className='detail-container'>
         <div className='detail-left'>
            <img
               src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
               alt={movie.title}
            />
            <h1 className='movie-title'>{movie.title}</h1>
         </div>

         <div className='detail-right'>
            <p className='movie-overview'>{movie.overview}</p>
            <span className='release-date'>
               Release date:{movie.release_date}
            </span>

            <div>
               <span
                  style={
                     homepage === ''
                        ? { display: 'none' }
                        : { display: 'block' }
                  }
               >
                  Official Website:
                  <a
                     href={homepage}
                     target='_blank'
                     rel='noopener noreferrer'
                     className='links'
                     style={{ boxShadow: 'none', wordBreak: 'break-all' }}
                  >
                     {homepage}
                  </a>
               </span>

               <span>
                  View on :
                  <a
                     href={`https://www.imdb.com/title/${imdbId}`}
                     className='links'
                     rel='noopener noreferrer'
                     target='_blank'
                     style={{ boxShadow: 'none' }}
                  >
                     IMDb
                  </a>
               </span>
            </div>

            <span className='rating'>Rating:{movie.vote_average}</span>

            <div className='movie-control-area'>
               <button
                  className='add-movie-btn btn'
                  disabled={isStored}
                  onClick={handleAddMovie}
               >
                  {isStored ? 'In WatchList' : 'Add to Watch List'}
               </button>
               <button
                  className='remove-movie-btn btn'
                  onClick={handleRemoveMovie}
                  disabled={!isStored}
               >
                  Remove from Watch List
               </button>
            </div>
         </div>
      </div>
   );
}
