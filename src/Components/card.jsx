import "./card.css"

export default function Card({ poster, title, rating = 0, onClick }) {
  const stars = '★'.repeat(Math.round(rating))

  return (
    <article
      className="card"
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          onClick?.()
        }
      }}
      role="button"
      tabIndex={0}
    >
      {poster ? (
        <img className="card-image" src={poster} alt={`${title} poster`} />
      ) : (
        <div className="card-image" aria-hidden="true" />
      )}

      <div className="card-content">
        <div className="card-heading">
          <h2>{title}</h2>
          <span className="profile" aria-label="User profile" />
        </div>

        <div className="card-meta">
          <span className="rating" aria-label={`${rating} star rating`}>
            {stars}
          </span>
        </div>
      </div>
    </article>
  )
}