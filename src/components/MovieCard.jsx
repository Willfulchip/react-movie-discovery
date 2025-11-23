import { Link } from 'react-router-dom';
import { ImageListItem, ImageListItemBar, IconButton } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import React from 'react';

export const MovieCard = React.memo(function MovieCard({ movie }) {
   const imgUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

   return (
      <ImageListItem
         key={movie.id}
         sx={{
            borderRadius: 2,
            overflow: 'hidden',
            backgroundColor: '#f0f0f0',
         }}
      >
         <Link
            to={`/movie/${movie.id}`}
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
               style={{ display: 'block', width: '100%', height: '340px' }}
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
                  <IconButton>
                     <InfoIcon />
                  </IconButton>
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
