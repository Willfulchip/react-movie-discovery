import { useState } from 'react';

export function useSelection(movies) {
   const [selectedIds, setSelectedIds] = useState(new Set());

   function toggleSelection(id) {
      const copy = new Set(selectedIds);
      copy.has(id) ? copy.delete(id) : copy.add(id);
      setSelectedIds(copy);
   }

   function selectAll() {
      const copy = new Set(selectedIds);
      movies.forEach((movie) => {
         copy.add(movie.id);
      });
      setSelectedIds(copy);
   }

   function clearSelection() {
      setSelectedIds(new Set());
   }

   return { selectedIds, toggleSelection, selectAll, clearSelection };
}
