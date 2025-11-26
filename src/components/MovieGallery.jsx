import { useEffect, useState } from 'react';
import { useSelection } from '../hooks/useSelection';

import { ActionBar } from './ActionBar';
import { MovieList } from './MovieList';
import { Pagination } from './Pagination';

export function MovieGallery({
   movies,
   mode,
   onAction,
   currentPage,
   totalPage,
   onPageChange,
   sortType,
   setSortType,
}) {
   const [isSelectionMode, setIsSelectionMode] = useState(false);

   const { selectedIds, toggleSelection, selectAll, clearSelection } =
      useSelection(movies);

   useEffect(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
   }, [currentPage]);

   function handleCancelSelection() {
      setIsSelectionMode(false);
      clearSelection();
   }

   return (
      <>
         <div className='movie-container'>
            <ActionBar
               movies={movies}
               sortType={sortType}
               setSortType={setSortType}
               selectedIds={selectedIds}
               selectAll={selectAll}
               clearSelection={clearSelection}
               isSelectionMode={isSelectionMode}
               setIsSelectionMode={setIsSelectionMode}
               mode={mode}
               onAction={onAction}
               handleCancelSelection={handleCancelSelection}
            />

            <MovieList
               movies={movies}
               isSelectionMode={isSelectionMode}
               selectedIds={selectedIds}
               toggleSelection={toggleSelection}
               totalPage={totalPage}
            />
         </div>

         {totalPage > 1 && (
            <Pagination
               currentPage={currentPage}
               totalPage={totalPage}
               onPageChange={onPageChange}
            />
         )}
      </>
   );
}
