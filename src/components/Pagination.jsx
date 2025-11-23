import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';

export function Pagination({ currentPage, totalPage, onPageChange }) {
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
