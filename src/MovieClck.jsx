import { useState } from 'react'
import './MovieClck.css'

const ratings = [
  { stars: 5, count: 38 },
  { stars: 4, count: 25 },
  { stars: 3, count: 12 },
  { stars: 2, count: 6 },
  { stars: 1, count: 3 },
]
export default function MovieClck({ movie, onBack }) {
  const [isAdded, setIsAdded] = useState(() => {
    const savedIds = JSON.parse(localStorage.getItem('watchlist') ?? '[]')
    return savedIds.includes(movie.id)
  })
  const highestCount = Math.max(...ratings.map((rating) => rating.count))

  const addToWatchlist = () => {
    const savedIds = JSON.parse(localStorage.getItem('watchlist') ?? '[]')

    if (!savedIds.includes(movie.id)) {
      localStorage.setItem(
        'watchlist',
        JSON.stringify([...savedIds, movie.id]),
      )
    }

    setIsAdded(true)
  }

  return (
    <main className="movie-details">
      {movie.poster ? (
        <img
          className="poster"
          src={movie.poster}
          alt={`${movie.title} poster`}
        />
      ) : (
        <div className="poster" aria-hidden="true" />
      )}

      <section className="movie-info">
        <h1>{movie.title}</h1>

        <div className="average-rating">
          <h2>Average Rating</h2>
          <p>{movie.rating}/5</p>
        </div>

        <div className="movie-description">
          <h2>Description</h2>
          <p>{movie.description || 'No description available.'}</p>
        </div>

        <div className="rating-distribution">
          {ratings.map((rating) => (
            <div className="rating-row" key={rating.stars}>
              <span>{'★'.repeat(rating.stars)}</span>
              <div className="rating-track">
                <div
                  className="rating-fill"
                  style={{ width: `${(rating.count / highestCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="actions">
          <button
            className={`watchlist${isAdded ? ' added' : ''}`}
            type="button"
            onClick={addToWatchlist}
            disabled={isAdded}
          >
            {isAdded ? 'Added' : 'Add to Watchlist'}
          </button>
          <button className="rate" type="button">Rate</button>
          <button className="back" type="button" onClick={onBack}>Back</button>
        </div>
      </section>
    </main>
  )
}