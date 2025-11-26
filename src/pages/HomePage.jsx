import { useEffect, useState } from 'react';

import { SkeletonCard } from '../components/SkeletonCard';
import { MovieGallery } from '../components/MovieGallery';

import { useFetch } from '../hooks/useFetch';
import { useSortedMovies } from '../hooks/useSortedMovies';

import { toast } from 'react-hot-toast';
import { useWatchList } from '../context/WatchListContext';

export function HomePage() {
   const [currentPage, setCurrentPage] = useState(1);

   const { data, isLoading, error } = useFetch(
      `https://api.themoviedb.org/3/movie/popular?page=${currentPage}`
   );

   const movies = data?.results || [];
   const totalPage = data?.total_pages || 1;

   const { sortedMovies, sortType, setSortType } = useSortedMovies(movies);

   const { addMovies } = useWatchList();

   useEffect(() => {
      if (error) {
         toast.error("Can't fetch movies");
      }
   }, [error]);

   function onPageChange(newPage) {
      if (newPage > 0 && newPage <= totalPage) {
         setCurrentPage(newPage);
      }
   }

   function handleAdd(selectedMovies) {
      addMovies(selectedMovies);
   }

   if (isLoading) {
      return (
         <div className='movie-container'>
            {new Array(20).fill(0).map((_, index) => (
               <SkeletonCard key={index} />
            ))}
         </div>
      );
   }

   if (error) {
      return (
         <div>
            <h2 style={{ color: 'red' }}>Can't not fetch Moives</h2>
         </div>
      );
   }

   return (
      <MovieGallery
         movies={sortedMovies}
         mode='add'
         onAction={handleAdd}
         currentPage={currentPage}
         totalPage={totalPage}
         onPageChange={onPageChange}
         sortType={sortType}
         setSortType={setSortType}
      />
   );
}
