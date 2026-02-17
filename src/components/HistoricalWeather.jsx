import React from 'react'

const HistoricalWeather = ({
  selectedDate,
  setSelectedDate,
  data,
  onFetchHistorical,
  disabled,
  loading,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedDate) return
    onFetchHistorical()
  }

  return (
    <div className="historical-section">
      <form className="historical-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="historical-date">Date</label>
          <input
            id="historical-date"
            type="date"
            value={selectedDate}
            max={new Date().toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(e.target.value)}
            disabled={disabled || loading}
          />
        </div>
        <button
          type="submit"
          className="secondary-btn"
          disabled={disabled || !selectedDate || loading}
        >
          {loading ? 'Loading…' : 'Fetch Historical'}
        </button>
      </form>

      {!data && (
        <p className="muted-text">
          Select a date and fetch to compare current and historical conditions.
        </p>
      )}

      {data && (
        <div className="historical-card">
          <h3>{data.location?.name}</h3>
          <p className="muted-text">
            {data.location?.region && `${data.location.region}, `} {data.location?.country}
          </p>

          <dl className="metric-list">
            <div>
              <dt>Average Temperature</dt>
              <dd>{data.temperature}°C</dd>
            </div>
            <div>
              <dt>Humidity</dt>
              <dd>{data.humidity}%</dd>
            </div>
            <div>
              <dt>Wind</dt>
              <dd>
                {data.wind_speed} km/h {data.wind_dir}
              </dd>
            </div>
            <div>
              <dt>Summary</dt>
              <dd>{data.summary}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  )
}

export default HistoricalWeather

