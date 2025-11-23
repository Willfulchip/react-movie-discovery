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

   function addMovie(movie) {
      setWatchList((prev) => [...prev, movie]);
      toast.success('Successfully added to Watchlist!');
   }

   function removeMovie(movieId) {
      setWatchList((prevList) =>
         prevList.filter((movie) => movie.id !== movieId)
      );
      toast.error('Removed from Watchlist.');
   }

   useEffect(() => {
      localStorage.setItem('watchList', JSON.stringify(watchList));
   }, [watchList]);

   return (
      <WatchListContext.Provider value={{ watchList, addMovie, removeMovie }}>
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
