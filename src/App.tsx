import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import SearchForm from './components/SearchForm/SearchForm'
import GenreList from './components/GenreList/GenreList'
import SortControl from './components/SortControl/SortControl'
import { GENRES } from './data/movies'

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All')

  function searchMovie(query: string) {
    console.log(`Searching '${query}' text`)
  }

  function selectGenre(genre: string) {
    setSelectedGenre(genre);
    console.log(`Selected '${genre}' genre`);
  }

  return (
    <div className="app">
      <div className="hero-area">
        <Header />

        <section className="hero">
          <h1 className="hero__title">Find Your Movie</h1>
          <SearchForm initialQuery="" onSearch={searchMovie} />
        </section>
      </div>

      <div className="content">
        <div className="filter-bar">
          <GenreList
            genres={GENRES}
            selectedGenre={selectedGenre}
            onSelect={selectGenre}
          />
          <SortControl />
        </div>
      </div>
    </div>
  )
}

export default App
