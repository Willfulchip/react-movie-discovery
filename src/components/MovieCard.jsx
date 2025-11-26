import { Link } from 'react-router-dom';
import {
   ImageListItem,
   ImageListItemBar,
   IconButton,
   Box,
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import React from 'react';

export const MovieCard = React.memo(function MovieCard({
   movie,
   isSelectionMode,
   isSelected,
   toggleSelection,
}) {
   const imgUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

   function handleClick(e) {
      if (isSelectionMode) {
         e.preventDefault();
         toggleSelection();
      }
   }

   return (
      <ImageListItem
         key={movie.id}
         sx={{
            borderRadius: 2,
            overflow: 'hidden',
            backgroundColor: '#f0f0f0',
            position: 'relative',
            transition: 'all 0.2s ease-in-out',
            border: isSelected ? '3px solid #1976d2' : '3px solid transparent',
            transform: isSelected ? 'scale(0.95)' : 'scale(1)',
            boxShadow: isSelected ? '0 4px 20px rgba(0, 0, 0, 0.3)' : 'none',
            '&:hover': {
               boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            },
         }}
      >
         {isSelectionMode && (
            <Box
               onClick={(e) => {
                  e.stopPropagation();
                  toggleSelection();
               }}
               sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  zIndex: 10,
                  color: isSelected ? '#1976d2' : '#fff',
                  background: isSelected ? '#fff' : 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '50%',
                  display: 'flex',
                  cursor: 'pointer',
               }}
            >
               {isSelected ? (
                  <CheckCircleIcon sx={{ fontSize: 30 }} />
               ) : (
                  <RadioButtonUncheckedIcon sx={{ fontSize: 30 }} />
               )}
            </Box>
         )}

         <Link
            to={`/movie/${movie.id}`}
            onClick={handleClick}
            style={{
               display: 'block',
               color: 'inherit',
               textDecoration: 'none',
            }}
         >
            <img
               src={`${imgUrl}?w=248&fit=crop&auto=format`}
               srcSet={`${imgUrl}?w=248&fit=crop&auto=format&dpr=2 2x`}
               loading='lazy'
               alt={movie.title}
               style={{
                  display: 'block',
                  width: '100%',
                  height: '340px',
                  filter: isSelected ? 'brightness(0.8)' : 'brightness(1)',
                  transition: 'filter 0.2s',
               }}
            />

            <ImageListItemBar
               title={movie.title}
               subtitle={
                  <span>
                     Rating:{' '}
                     <span style={{ color: 'red' }}>{movie.vote_average}</span>
                  </span>
               }
               position='below'
               actionIcon={
                  !isSelectionMode && (
                     <IconButton>
                        <InfoIcon />
                     </IconButton>
                  )
               }
               sx={{
                  ml: '10px',
                  '& .MuiImageListItemBar-title': {
                     fontSize: '1rem',
                     lineHeight: '1.4',
                     whiteSpace: 'normal',
                     fontWeight: 'bold',
                  },
                  '& .MuiImageListItemBar-subtitle': {
                     fontSize: '0.8rem',
                     lineHeight: '1.4',
                  },
               }}
            />
         </Link>
      </ImageListItem>
   );
});
