import { MovieCard } from './MovieCard';

import { useTheme } from '@mui/material/styles';
import { ImageList, Box, useMediaQuery } from '@mui/material';

export function MovieList({
   movies,
   isSelectionMode,
   selectedIds,
   toggleSelection,
}) {
   const theme = useTheme();
   const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
   const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));

   function getCols() {
      if (isSmallScreen) return 2;
      if (isMediumScreen) return 3;
      return 4;
   }

   return (
      <>
         <Box
            sx={{
               width: '100%',
               maxWidth: '950px',
               margin: '0 auto',
               padding: '2',
            }}
         >
            <ImageList
               cols={getCols()}
               gap={16}
               sx={{
                  overflow: 'hidden',
               }}
            >
               {movies.map((movie) => {
                  const isSelected = selectedIds
                     ? selectedIds.has(movie.id)
                     : false;
                  return (
                     <MovieCard
                        movie={movie}
                        key={movie.id}
                        isSelectionMode={isSelectionMode}
                        isSelected={isSelected}
                        toggleSelection={() => toggleSelection(movie.id)}
                     />
                  );
               })}
            </ImageList>
         </Box>
      </>
   );
}
