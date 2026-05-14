import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import SearchForm from './components/SearchForm/SearchForm'
import GenreList from './components/GenreList/GenreList'
import SortControl from './components/SortControl/SortControl'
import { GENRES } from './data/movies'

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All')

  return (
    <div className="app">
      <div className="hero-area">
        <Header />

        <section className="hero">
          <h1 className="hero__title">Find Your Movie</h1>
          <SearchForm initialQuery="" onSearch={() => {}} />
        </section>
      </div>

      <div className="content">
        <div className="filter-bar">
          <GenreList
            genres={GENRES}
            selectedGenre={selectedGenre}
            onSelect={setSelectedGenre}
          />
          <SortControl />
        </div>
      </div>
    </div>
  )
}

export default App
