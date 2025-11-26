import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { toast } from 'react-hot-toast';
import { useEffect, useState } from 'react';

export function Pagination({ currentPage, totalPage, onPageChange }) {
   const [inputVal, setInputVal] = useState(currentPage);

   useEffect(() => setInputVal(currentPage), [currentPage]);

   return (
      <div className='pagination-container'>
         <button
            className='prev-btn'
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
         >
            <ArrowBackIcon />
         </button>

         <span className='page-indicator'>{`Page ${currentPage} of ${totalPage}`}</span>

         <form
            onSubmit={(e) => {
               e.preventDefault();
               onPageChange(inputVal);

               if (inputVal > totalPage || inputVal < 0) {
                  toast.error('Exceed the scopes');
                  setInputVal(currentPage);
               }
            }}
         >
            <input
               type='number'
               value={inputVal}
               onChange={(e) => {
                  setInputVal(e.target.value);
               }}
               style={{
                  width: '80px',
                  height: '30px',
                  border: 'none',
                  outline: 'none',
                  padding: '10px',
               }}
            />
         </form>

         <button
            className='next-btn'
            disabled={currentPage === totalPage}
            onClick={() => onPageChange(currentPage + 1)}
         >
            <ArrowForward />
         </button>
      </div>
   );
}
