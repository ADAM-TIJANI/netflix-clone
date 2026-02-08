import React from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import MovieRow from './components/MovieRow';
import './App.css';
import {
  fetchTrendingMovies,
  fetchNetflixOriginals,
  fetchTopRated,
  fetchActionMovies,
  fetchComedyMovies,
  fetchHorrorMovies,
  fetchRomanceMovies,
  fetchDocumentaries
} from './services/api';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      
      <div className="app-content">
        <MovieRow 
          title="NETFLIX ORIGINALS" 
          fetchFunction={fetchNetflixOriginals}
          isLarge={true}
        />
        <MovieRow 
          title="Trending Now" 
          fetchFunction={fetchTrendingMovies}
        />
        <MovieRow 
          title="Top Rated" 
          fetchFunction={fetchTopRated}
        />
        <MovieRow 
          title="Action Movies" 
          fetchFunction={fetchActionMovies}
        />
        <MovieRow 
          title="Comedy Movies" 
          fetchFunction={fetchComedyMovies}
        />
        <MovieRow 
          title="Horror Movies" 
          fetchFunction={fetchHorrorMovies}
        />
        <MovieRow 
          title="Romance Movies" 
          fetchFunction={fetchRomanceMovies}
        />
        <MovieRow 
          title="Documentaries" 
          fetchFunction={fetchDocumentaries}
        />
      </div>
    </div>
  );
}

export default App;
