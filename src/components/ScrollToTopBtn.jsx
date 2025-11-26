import { useScrollTrigger, Zoom, Fab, Box } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useCallback } from 'react';

export function ScrollToTopBar() {
   const trigger = useScrollTrigger({
      disableHysteresis: true,
      threshold: 100,
   });

   const handleClick = useCallback(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
   }, []);

   return (
      <Zoom in={trigger}>
         <Box
            role='presentation'
            sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}
         >
            <Fab
               onClick={handleClick}
               color='primary'
               size='medium'
               sx={{
                  backgroundColor: '#007bff',
                  '&:hover': {
                     backgroundColor: '#006ce0',
                  },
               }}
            >
               <KeyboardArrowUpIcon />
            </Fab>
         </Box>
      </Zoom>
   );
}
