
import "./header.css"
import ProfilePic from "./ProfilePic"
export default function Header({ query, onQuery }) {
  return (
    <header className="header">
      <div className="window-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <label className="search">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="#1f2937" />
          <circle cx="11" cy="11" r="3.5" fill="#fff" />
        </svg>
        <input
          type="search"
          placeholder="Search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          aria-label="Search movies and games"
        />
      </label>
      <ProfilePic></ProfilePic>
      
    </header>
  )
}