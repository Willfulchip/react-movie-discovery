import { useState, useMemo, useEffect } from 'react';

import { useWatchList } from '../context/WatchListContext';

import { MovieGallery } from '../components/MovieGallery';

import { useSortedMovies } from '../hooks/useSortedMovies';

export function WatchListPage() {
   const [currentPage, setCurrentPage] = useState(1);
   const { watchList, removeMovies } = useWatchList();

   const { sortedMovies, sortType, setSortType } = useSortedMovies(watchList);

   const ITEMS_PER_PAGE = 20;
   const totalPage = Math.ceil(watchList.length / ITEMS_PER_PAGE) || 1;

   const displayedMovies = useMemo(() => {
      const start = (currentPage - 1) * ITEMS_PER_PAGE;
      const end = start + ITEMS_PER_PAGE;
      return sortedMovies.slice(start, end);
   }, [currentPage, sortedMovies]);

   useEffect(() => {
      if (currentPage > totalPage && totalPage > 0) {
         setCurrentPage(totalPage);
      }
   }, [totalPage, currentPage]);

   function onPageChange(newPage) {
      if (newPage > 0 && newPage <= totalPage) {
         setCurrentPage(newPage);
      }
   }

   function handleDelete(ids) {
      removeMovies(ids);
   }

   return (
      <MovieGallery
         movies={displayedMovies}
         mode='delete'
         onAction={handleDelete}
         currentPage={currentPage}
         totalPage={totalPage}
         onPageChange={onPageChange}
         sortType={sortType}
         setSortType={setSortType}
      />
   );
}
