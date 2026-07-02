import { useState } from 'react'

const API_KEY = 'f6c644bf' // Replace with your OMDB API key

function App() {
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  async function searchMovies() {
    if (search.trim() === '') return
    setLoading(true)
    setError('')
    setMovies([])
    setSelected(null)

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
      )
      const data = await response.json()
      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setError(data.Error)
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    }
    setLoading(false)
  }

  async function getMovieDetails(imdbID) {
    const response = await fetch(
      `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
    )
    const data = await response.json()
    setSelected(data)
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.logo}>🎬 MovieSearch</h1>
        <p style={styles.tagline}>Search millions of movies and TV shows</p>

        {/* Search bar */}
        <div style={styles.searchBar}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchMovies()}
            placeholder="Search for a movie or TV show..."
            style={styles.input}
          />
          <button onClick={searchMovies} style={styles.button}>
            Search
          </button>
        </div>
      </div>

      <div style={styles.content}>
        {/* Loading */}
        {loading && (
          <div style={styles.centered}>
            <p style={{ color: '#aaa', fontSize: '18px' }}>🔍 Searching...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={styles.centered}>
            <p style={{ color: '#e50914', fontSize: '18px' }}>❌ {error}</p>
          </div>
        )}

        {/* Movie detail modal */}
        {selected && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <button onClick={() => setSelected(null)} style={styles.closeBtn}>✕ Close</button>
              <div style={styles.modalInner}>
                {selected.Poster !== 'N/A' && (
                  <img src={selected.Poster} alt={selected.Title} style={styles.modalPoster} />
                )}
                <div style={styles.modalInfo}>
                  <h2 style={{ color: 'white', margin: '0 0 8px' }}>{selected.Title}</h2>
                  <div style={styles.badgeRow}>
                    <span style={styles.badge}>{selected.Year}</span>
                    <span style={styles.badge}>{selected.Rated}</span>
                    <span style={styles.badge}>{selected.Runtime}</span>
                    <span style={{ ...styles.badge, background: '#e50914' }}>{selected.Type}</span>
                  </div>
                  <p style={{ color: '#f5c518', margin: '8px 0' }}>⭐ {selected.imdbRating} / 10</p>
                  <p style={{ color: '#ccc', lineHeight: '1.6' }}>{selected.Plot}</p>
                  <p style={{ color: '#aaa' }}><strong style={{ color: '#fff' }}>Director:</strong> {selected.Director}</p>
                  <p style={{ color: '#aaa' }}><strong style={{ color: '#fff' }}>Cast:</strong> {selected.Actors}</p>
                  <p style={{ color: '#aaa' }}><strong style={{ color: '#fff' }}>Genre:</strong> {selected.Genre}</p>
                  
                   <a href={`https://www.imdb.com/title/${selected.imdbID}`}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.imdbLink}
                  >
                    View on IMDB &#8594;
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Movie grid */}
        {movies.length > 0 && (
          <>
            <p style={{ color: '#aaa', marginBottom: '16px' }}>{movies.length} results found</p>
            <div style={styles.grid}>
              {movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  style={styles.card}
                  onClick={() => getMovieDetails(movie.imdbID)}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {movie.Poster !== 'N/A' ? (
                    <img src={movie.Poster} alt={movie.Title} style={styles.poster} />
                  ) : (
                    <div style={styles.noPoster}>🎬<br />No Image</div>
                  )}
                  <div style={styles.cardInfo}>
                    <p style={styles.cardTitle}>{movie.Title}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#aaa', fontSize: '13px' }}>{movie.Year}</span>
                      <span style={{
                        background: movie.Type === 'movie' ? '#e50914' : '#0071eb',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        textTransform: 'capitalize'
                      }}>
                        {movie.Type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#141414',
    color: 'white',
    fontFamily: 'sans-serif',
  },
  header: {
    background: 'linear-gradient(180deg, #000 0%, #141414 100%)',
    padding: '60px 40px 40px',
    textAlign: 'center',
  },
  logo: {
    fontSize: '36px',
    margin: '0 0 8px',
    color: '#e50914',
  },
  tagline: {
    color: '#aaa',
    margin: '0 0 24px',
    fontSize: '16px',
  },
  searchBar: {
    display: 'flex',
    gap: '10px',
    maxWidth: '600px',
    margin: '0 auto',
  },
  input: {
    flex: 1,
    padding: '14px 18px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1px solid #333',
    background: '#2a2a2a',
    color: 'white',
    outline: 'none',
  },
  button: {
    padding: '14px 28px',
    fontSize: '16px',
    background: '#e50914',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  content: {
    padding: '30px 40px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  centered: {
    textAlign: 'center',
    padding: '40px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '20px',
  },
  card: {
    background: '#1f1f1f',
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  poster: {
    width: '100%',
    height: '240px',
    objectFit: 'cover',
    display: 'block',
  },
  noPoster: {
    width: '100%',
    height: '240px',
    background: '#2a2a2a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    color: '#555',
    fontSize: '14px',
    textAlign: 'center',
  },
  cardInfo: {
    padding: '10px',
  },
  cardTitle: {
    margin: '0 0 6px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: 'white',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  modal: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalContent: {
    background: '#1f1f1f',
    borderRadius: '12px',
    padding: '30px',
    maxWidth: '750px',
    width: '90%',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  closeBtn: {
    background: 'transparent',
    border: '1px solid #555',
    color: '#aaa',
    padding: '6px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  modalInner: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  modalPoster: {
    width: '180px',
    borderRadius: '8px',
    objectFit: 'cover',
  },
  modalInfo: {
    flex: 1,
    minWidth: '200px',
  },
  badgeRow: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    margin: '8px 0',
  },
  badge: {
    background: '#333',
    color: '#ccc',
    padding: '3px 10px',
    borderRadius: '4px',
    fontSize: '12px',
  },
  imdbLink: {
    display: 'inline-block',
    marginTop: '16px',
    background: '#f5c518',
    color: '#000',
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
}

export default App