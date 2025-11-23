import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { MovieList } from '../components/MovieList';
import { Pagination } from '../components/Pagination';
import { useState } from 'react';

export function SearchPage() {
   const [searchParams] = useSearchParams();
   const [currentPage, setCurrentPage] = useState(1);
   const query = searchParams.get('query');

   if (!query) {
      return (
         <div>
            <h2 style={{ fontSize: '2rem' }}>"Enter Something"</h2>
         </div>
      );
   }

   const searchUrl = `https://api.themoviedb.org/3/search/movie?query=${query}&page=${currentPage}`;
   const { data, isLoading, error } = useFetch(searchUrl, []);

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
