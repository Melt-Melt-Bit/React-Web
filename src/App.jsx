import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Card from './Components/card'
import MovieClck from './MovieClck'

/* Movie items */
import posterOne from './assets/Movie/Breaking Bad.png'
import posterTwo from "./assets/Movie/Five-Nights-At-Diddy's.png"
const items = [
  { title: 'Breaking Bad', category: 'Movies', rating: 4.5, poster: posterOne },
  { title: 'Five Nights at Diddy\'s', category: 'Movies', rating: 4.0, poster: posterTwo },
  { title: 'Movie 3', category: 'Games', rating: 4.5 },
  { title: 'Movie 4', category: 'Trending', rating: 5.0 },
  { title: 'Movie 5', category: 'Movies', rating: 4.0 },
  { title: 'Movie 6', category: 'Games', rating: 4.5 },
  { title: 'Movie 7', category: 'Trending', rating: 4.0 },
  { title: 'Movie 8', category: 'Games', rating: 5.0 },
]

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const categories = ['All', 'Movies', 'Games', 'Trending', 'Tier List']

  const visibleItems = items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category
    const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Header query={query} onQuery={setQuery} />

      {selectedMovie ? (
        <MovieClck
          movie={selectedMovie}
          onBack={() => setSelectedMovie(null)}
        />
      ) : (
        <main className="main">
          <nav className="category-tabs" aria-label="Media categories">
            {categories.map((tab) => (
              <button
                key={tab}
                className={category === tab ? 'category-tab active' : 'category-tab'}
                onClick={() => setCategory(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>

          <section className="card-grid" aria-label="Media library">
            {visibleItems.map((item) => (
              <Card
                key={item.title}
                poster={item.poster}
                title={item.title}
                rating={item.rating}
                onClick={() => setSelectedMovie(item)}
              />
            ))}
          </section>
        </main>
      )}

      <Footer />
    </>
  )
}

export default App