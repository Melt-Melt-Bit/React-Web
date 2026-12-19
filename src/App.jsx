import { useEffect, useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Card from './Components/card'
import MovieClck from './MovieClck'
import { fetchMovies } from './lib/movies'

function App() {
  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const categories = ['All', 'Movies', 'Games', 'Trending', 'Tier List']

  useEffect(() => {
    let isMounted = true

    fetchMovies()
      .then((movies) => {
        if (isMounted) setItems(movies)
      })
      .catch((error) => {
        if (isMounted) setLoadError(error.message)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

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

          {isLoading && <p role="status">Loading your library...</p>}
          {loadError && <p role="alert">{loadError}</p>}

          <section className="card-grid" aria-label="Media library">
            {visibleItems.map((item) => (
              <Card
                key={item.id}
                poster={item.poster}
                title={item.title}
                rating={item.rating}
                onClick={() => setSelectedMovie(item)}
              />
            ))}
            {!isLoading && !loadError && visibleItems.length === 0 && (
              <p>No titles found. Add titles to your Supabase movies table.</p>
            )}
          </section>
        </main>
      )}

      <Footer />
    </>
  )
}

export default App