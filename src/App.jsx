import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { Footer } from './components/Footer';
import { Routes, Route } from 'react-router-dom';
import { DetailPage } from './pages/DetailPage';
import { WatchListPage } from './pages/WatchListPage';
import { WatchListProvider } from './context/WatchListContext';
import { SearchPage } from './pages/SearchPage';

import { Toaster } from 'react-hot-toast';

import './App.css';

export default function App() {
   return (
      <WatchListProvider>
         <div className='wrapper'>
            <Toaster position='top-center' />
            <Header />

            <Routes>
               <Route path='/' element={<HomePage />} />
               <Route path='/movie/:movieId' element={<DetailPage />} />
               <Route path='/watchlist' element={<WatchListPage />} />
               <Route path='/search' element={<SearchPage />} />
            </Routes>

            <Footer />
         </div>
      </WatchListProvider>
   );
}
