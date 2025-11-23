import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';

export function Header() {
   let navigate = useNavigate();
   const [searchTerm, setSearchTerm] = useState('');

   const [searchParams] = useSearchParams();
   const query = searchParams.get('query');

   useEffect(() => {
      if (query) {
         setSearchTerm(query);
      }
   }, []);

   useEffect(() => {
      const timer = setTimeout(() => {
         if (searchTerm) {
            navigate(`/search?query=${searchTerm}`);
            setSearchTerm(searchTerm);
         } else {
            navigate('/');
         }
      }, 500);

      return () => clearTimeout(timer);
   }, [searchTerm]);

   return (
      <header className='header'>
         <h3>
            <Link
               to='/'
               className='links'
               style={{ color: '#000', boxShadow: 'none' }}
               onClick={() => setSearchTerm('')}
            >
               Movie-Discovery
            </Link>
         </h3>

         <nav>
            <Link to='/' className='links' onClick={() => setSearchTerm('')}>
               Home
            </Link>
            <Link to='/watchlist' className='links'>
               Watch List
            </Link>
         </nav>

         <form
            action=''
            onSubmit={(e) => {
               e.preventDefault();
               if (searchTerm.trim()) {
                  navigate(`/search?query=${searchTerm}`);
               }
            }}
         >
            <div className='search-wrapper'>
               <input
                  type='text'
                  className='search-bar'
                  placeholder='Type here'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />

               <SearchIcon className='search-icon' />
            </div>
         </form>
      </header>
   );
}
