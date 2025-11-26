import { useSearchParams } from 'react-router-dom';

import { useFetch } from '../hooks/useFetch';
import { useSortedMovies } from '../hooks/useSortedMovies';

import { useState } from 'react';
import { useWatchList } from '../context/WatchListContext';

import { MovieGallery } from '../components/MovieGallery';

export function SearchPage() {
   const [searchParams] = useSearchParams();
   const [currentPage, setCurrentPage] = useState(1);
   const query = searchParams.get('query');

   const searchUrl = `https://api.themoviedb.org/3/search/movie?query=${query}&page=${currentPage}`;
   const { data, isLoading, error } = useFetch(searchUrl, []);

   const movies = data?.results || [];
   const totalPage = data?.total_pages || 1;

   const { sortedMovies, sortType, setSortType } = useSortedMovies(movies);

   const { addMovies } = useWatchList();

   function onPageChange(newPage) {
      if (newPage > 0 && newPage <= totalPage) {
         setCurrentPage(newPage);
      }
   }

   function handleAdd(selectedMovies) {
      addMovies(selectedMovies);
   }

   if (!query) {
      return (
         <div>
            <h2 style={{ fontSize: '2rem' }}>"Enter Something"</h2>
         </div>
      );
   }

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
