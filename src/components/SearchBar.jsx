import React from 'react'

const SearchBar = ({ location, onLocationChange, onSearch, loading, error, onClearError }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!location.trim()) {
      return
    }
    onSearch()
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="field-group">
        <label htmlFor="location">Location</label>
        <input
          id="location"
          type="text"
          placeholder="City or City, Country (e.g. Paris or Paris, France)"
          value={location}
          onChange={(e) => {
            if (error && onClearError) onClearError()
            onLocationChange(e.target.value)
          }}
        />
      </div>

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? 'Loading…' : 'Search'}
      </button>

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default SearchBar

