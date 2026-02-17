import React from 'react'

const WeatherCard = ({ data, additional, loading }) => {
  if (loading && !data) {
    return <p>Fetching weather data…</p>
  }

  if (!data) {
    return <p className="muted-text">Search for a location to see the latest weather.</p>
  }

  const {
    location,
    temperature,
    feelslike,
    humidity,
    wind_speed,
    wind_dir,
    pressure,
    uv_index,
    weather_descriptions,
    weather_icons,
  } = data

  const description = weather_descriptions?.[0]
  const icon = weather_icons?.[0]

  return (
    <div className="weather-card">
      <div className="weather-card-header">
        <div>
          <h3>{location?.name}</h3>
          <p className="muted-text">
            {location?.region && `${location.region}, `} {location?.country}
          </p>
        </div>
        {icon && (
          <img
            src={icon}
            alt={description || 'Weather icon'}
            className="weather-icon"
            loading="lazy"
          />
        )}
      </div>

      <div className="weather-grid">
        <div>
          <p className="metric-primary">
            {temperature}
            <span className="metric-unit">°C</span>
          </p>
          <p className="muted-text">Feels like {feelslike}°C</p>
          {description && <p className="description">{description}</p>}
        </div>

        <dl className="metric-list">
          <div>
            <dt>Humidity</dt>
            <dd>{humidity}%</dd>
          </div>
          <div>
            <dt>Wind</dt>
            <dd>
              {wind_speed} km/h {wind_dir}
            </dd>
          </div>
          <div>
            <dt>Pressure</dt>
            <dd>{pressure} mb</dd>
          </div>
          <div>
            <dt>UV Index</dt>
            <dd>{uv_index}</dd>
          </div>
        </dl>
      </div>

      {additional && (
        <div className="additional-section">
          {additional.astronomy && (
            <div className="additional-row">
              <h4>Astronomy</h4>
              <p className="muted-text">
                Sunrise {additional.astronomy.sunrise}, Sunset {additional.astronomy.sunset}
              </p>
            </div>
          )}

          {additional.air_quality && (
            <div className="additional-row">
              <h4>Air Quality</h4>
              <p className="muted-text">
                US EPA Index: {additional.air_quality['us-epa-index']} · GB Defra Index:{' '}
                {additional.air_quality['gb-defra-index']}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default WeatherCard

