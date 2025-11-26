import { useState, useEffect, useRef } from 'react';

import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

export function ActionBar({
   movies,
   selectedIds,
   selectAll,
   sortType,
   setSortType,
   isSelectionMode,
   setIsSelectionMode,
   mode,
   onAction,
   handleCancelSelection,
   clearSelection,
}) {
   const [isOpen, setIsOpen] = useState(false);
   const dropdownRef = useRef(null);

   const isAllSelected =
      movies.length > 0 && movies.every((movie) => selectedIds.has(movie.id));

   useEffect(() => {
      const handleClickOutside = (e) => {
         if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setIsOpen(false);
         }
      };

      document.addEventListener('mousedown', handleClickOutside);

      return () => {
         document.removeEventListener('mousedown', handleClickOutside);
      };
   }, []);

   function handleAction() {
      if (mode === 'add') {
         const selectedMovies = movies.filter((movie) =>
            selectedIds.has(movie.id)
         );
         onAction(selectedMovies);
      } else if (mode === 'delete') {
         onAction(selectedIds);
      }

      handleCancelSelection();
   }

   return (
      <div className='header-controls'>
         <div className='dropdown-container' ref={dropdownRef}>
            <button
               onClick={() => {
                  setIsOpen(!isOpen);
               }}
               className='dropdown-trigger'
            >
               Sort By Rating
               <ArrowDropUpIcon
                  style={{
                     transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                     transition: 'transform 0.3s ease',
                  }}
               />
            </button>

            {isOpen && (
               <ul className='dropdown-menu'>
                  <li
                     className={sortType === 'Default' ? 'active' : ''}
                     onClick={() => {
                        setSortType('Default');
                        setIsOpen(false);
                     }}
                  >
                     Default
                  </li>
                  <li
                     className={sortType === 'Desc' ? 'active' : ''}
                     onClick={() => {
                        setSortType('Desc');
                        setIsOpen(false);
                     }}
                  >
                     Desc
                  </li>
                  <li
                     className={sortType === 'Asc' ? 'active' : ''}
                     onClick={() => {
                        setSortType('Asc');
                        setIsOpen(false);
                     }}
                  >
                     Asc
                  </li>
               </ul>
            )}
         </div>

         <div className='action-container'>
            {!isSelectionMode ? (
               <>
                  <button
                     onClick={() => {
                        setIsSelectionMode(true);
                     }}
                     className='btn select-btn'
                  >
                     Select / Edit
                  </button>
               </>
            ) : (
               <>
                  <button
                     className='btn select-all-btn'
                     onClick={() => {
                        if (isAllSelected) {
                           clearSelection();
                        } else {
                           selectAll();
                        }
                     }}
                  >
                     Select All
                  </button>

                  <button
                     className={
                        mode === 'add' ? 'btn add-btn' : 'btn delete-btn'
                     }
                     onClick={handleAction}
                     disabled={selectedIds.size === 0}
                  >
                     {mode === 'add' ? 'Add' : `Delete ${selectedIds.size}`}
                  </button>

                  <button
                     className='btn cancel-btn'
                     onClick={(e) => {
                        e.stopPropagation();
                        handleCancelSelection();
                     }}
                  >
                     Cancel
                  </button>
               </>
            )}
         </div>
      </div>
   );
}
