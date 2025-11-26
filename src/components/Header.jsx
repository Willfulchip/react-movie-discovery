import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useSearchParams } from 'react-router-dom';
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
      if (!searchTerm.trim()) return;

      const timer = setTimeout(() => {
         navigate(`/search?query=${searchTerm}`);
      }, 500);

      return () => clearTimeout(timer);
   }, [searchTerm]);

   return (
      <header className='header'>
         <h3>
            <NavLink
               to='/'
               className='links'
               style={{ color: '#000', boxShadow: 'none' }}
               onClick={() => setSearchTerm('')}
            >
               Movie-Discovery
            </NavLink>
         </h3>

         <nav>
            <NavLink
               to='/'
               className={({ isActive }) =>
                  isActive ? 'links active' : 'links'
               }
               onClick={() => setSearchTerm('')}
            >
               Home
            </NavLink>
            <NavLink
               to='/watchlist'
               className={({ isActive }) =>
                  isActive ? 'links active' : 'links'
               }
               onClick={() => setSearchTerm('')}
            >
               Watch List
            </NavLink>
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
