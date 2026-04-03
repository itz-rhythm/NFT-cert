import { useState } from 'react'

const API_URL = '/api'
console.log('[DEBUG] API_URL:', API_URL);

export default function VerifyCertificate() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setSearched(false)
    setResults([])
    setError(null)

    try {
      const response = await fetch(`${API_URL}/certificates/${query}`, {
        headers: {
          'Accept': 'application/json'
        }
      })
      const data = await response.json()

      if (response.ok) {
        setResults(data.certificates || [])
        setSearched(true)
        
        if (!data.certificates || data.certificates.length === 0) {
          // Check if they searched for the contract address itself (common mistake)
          const contractAddr = "0x4e80ba32eded59fad724355c1a44da9121023b8d".toLowerCase();
          if (query.toLowerCase() === contractAddr) {
            setError("No certificates found. Note: You searched for the Contract Address itself. Try searching for the Recipient's wallet address instead.")
          } else {
            setError('No certificates found for this wallet address in the recent history.')
          }
        }
      } else {
        setError(data.detail || data.message || 'An error occurred while searching.')
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError(`Failed to connect to the backend server. Error: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setQuery('')
    setResults([])
    setSearched(false)
    setError(null)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Verify Certificate</h1>
        <p>Enter a wallet address to look up certificates issued to that address.</p>
      </div>

      <div className="verify-search-container">
        <form onSubmit={handleSearch}>
          <div className="search-bar">
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                id="walletSearch"
                type="text"
                placeholder="Enter wallet address (0x...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ whiteSpace: 'nowrap' }}
            >
              {loading ? 'Searching…' : 'Search'}
            </button>
            {(results.length > 0 || error) && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleClear}
              >
                Clear
              </button>
            )}
          </div>
          <p className="search-hint">
            Example: 0xAbCd1234... — certificates are looked up by recipient wallet address.
          </p>
        </form>
      </div>

      {/* Empty state & Errors */}
      {!searched && !loading && !error && (
        <div className="result-card empty-state">
          <div className="empty-icon">🏅</div>
          <p>Search a wallet address above to view certificates.</p>
        </div>
      )}

      {error && !loading && (
        <div className="result-card empty-state" style={{ color: '#9b2c2c', borderColor: '#feb2b2', background: '#fff0f0' }}>
          <div className="empty-icon">❌</div>
          <p>{error}</p>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="result-card empty-state">
          <div className="empty-icon" style={{ animation: 'spin 1s linear infinite' }}>⏳</div>
          <p>Looking up certificates…</p>
        </div>
      )}

      {/* Results */}
      {searched && results.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {results.map((cert, idx) => (
            <div className="result-card" key={idx}>
              <div className="result-status">✅ {cert.status}</div>
              <div className="result-grid">
                <div className="result-field">
                  <label>Certificate ID</label>
                  <p>{cert.certId || cert.cert_id}</p>
                </div>
                <div className="result-field">
                  <label>Recipient</label>
                  <p>{cert.recipient}</p>
                </div>
                <div className="result-field">
                  <label>Course / Title</label>
                  <p>{cert.course}</p>
                </div>
                <div className="result-field">
                  <label>Issuer</label>
                  <p>{cert.issuer}</p>
                </div>
                <div className="result-field">
                  <label>Issue Date</label>
                  <p>{cert.issueDate}</p>
                </div>
                {cert.grade && (
                   <div className="result-field">
                     <label>Grade</label>
                     <p>{cert.grade}</p>
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
