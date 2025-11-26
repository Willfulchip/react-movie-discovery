import { createContext, useContext, useEffect, useState } from 'react';

import { toast } from 'react-hot-toast';

const WatchListContext = createContext();

function loadData() {
   try {
      const data = localStorage.getItem('watchList');
      return data ? JSON.parse(data) : [];
   } catch (err) {
      console.error('failed to parse watchlist', err);
      return [];
   }
}

export function WatchListProvider({ children }) {
   const [watchList, setWatchList] = useState(loadData);

   function addMovies(movies) {
      movies.forEach((movie) => {
         setWatchList((prev) => [...prev, movie]);
      });
      toast.success('Successfully added to Watchlist!', {
         position: 'bottom-center',
      });
   }

   function removeMovies(movieIds) {
      movieIds.forEach((id) => {
         setWatchList((prevList) =>
            prevList.filter((movie) => movie.id !== id)
         );
      });
      toast.success('Successfully removed from Watchlist.', {
         position: 'bottom-center',
      });
   }

   useEffect(() => {
      localStorage.setItem('watchList', JSON.stringify(watchList));
   }, [watchList]);

   return (
      <WatchListContext.Provider value={{ watchList, addMovies, removeMovies }}>
         {children}
      </WatchListContext.Provider>
   );
}

export function useWatchList() {
   const context = useContext(WatchListContext);
   if (!context) {
      throw new Error('no context');
   }
   return context;
}
