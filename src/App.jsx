import { Routes, Route } from 'react-router-dom';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTopBar } from './components/ScrollToTopBtn';

import { HomePage } from './pages/HomePage';
import { DetailPage } from './pages/DetailPage';
import { WatchListPage } from './pages/WatchListPage';
import { SearchPage } from './pages/SearchPage';

import { WatchListProvider } from './context/WatchListContext';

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

            <ScrollToTopBar />

            <Footer />
         </div>
      </WatchListProvider>
   );
}
