import { useState, useMemo } from 'react';

export function useSortedMovies(movies) {
   const [sortType, setSortType] = useState('Default');

   const sortedMovies = useMemo(() => {
      if (sortType === 'Desc') {
         return [...movies].sort((a, b) => b.vote_average - a.vote_average);
      } else if (sortType === 'Asc') {
         return [...movies].sort((a, b) => a.vote_average - b.vote_average);
      } else if (sortType === 'Default') {
         return movies;
      }
   }, [movies, sortType]);

   return { sortType, setSortType, sortedMovies };
}
