import { useEffect, useState } from 'react';

const token = import.meta.env.VITE_TMDB_API_TOKEN;

const options = {
   method: 'GET',
   headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`,
   },
};

export function useFetch(url) {
   const [data, setData] = useState([]);
   const [isLoading, setIsloading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const controller = new AbortController();

      const fetchData = async () => {
         setIsloading(true);
         setError(null);

         try {
            const response = await fetch(url, {
               ...options,
               signal: controller.signal,
            });

            if (!response.ok) {
               throw new Error('fail to fetch');
            }

            const res = await response.json();
            setData(res);

            console.log('Fetch Success');
         } catch (err) {
            if (err.name !== 'AbortError') {
               setError(err.message);
            }
         } finally {
            setIsloading(false);
         }
      };

      fetchData();

      return () => {
         controller.abort();
      };
   }, [url]);

   return { data, isLoading, error };
}
