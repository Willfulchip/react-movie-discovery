import { useState } from 'react';
import { MovieList } from '../components/MovieList';
import { useFetch } from '../hooks/useFetch';
import { Pagination } from '../components/Pagination';
import { SkeletonCard } from '../components/SkeletonCard';

import { toast } from 'react-hot-toast';

export function HomePage() {
   const [currentPage, setCurrentPage] = useState(1);

   const { data, isLoading, error } = useFetch(
      `https://api.themoviedb.org/3/movie/popular?page=${currentPage}`
   );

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
      toast.error("Can't fetch movies");

      return (
         <div>
            <h2 style={{ color: 'red' }}>Can't not fetch Moives</h2>
         </div>
      );
   }

   const movies = data?.results || [];
   const totalPage = data?.total_pages || 1;

   function onPageChange(newPage) {
      if (newPage > 0 && newPage <= totalPage) {
         setCurrentPage(newPage);
      }
   }

   return (
      <>
         <div className='movie-container'>
            <MovieList movies={movies} />
         </div>

         <Pagination
            currentPage={currentPage}
            totalPage={totalPage}
            onPageChange={onPageChange}
         />
      </>
   );
}
