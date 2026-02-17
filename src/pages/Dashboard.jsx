import React from 'react'
import SearchBar from '../components/SearchBar.jsx'
import WeatherCard from '../components/WeatherCard.jsx'
import HistoricalWeather from '../components/HistoricalWeather.jsx'
import ReportView from '../components/ReportView.jsx'
import useWeather from '../hooks/useWeather.js'

const Dashboard = () => {
  const {
    location,
    setLocation,
    selectedDate,
    setSelectedDate,
    currentWeather,
    historicalWeather,
    additionalData,
    loading,
    error,
    report,
    handleSearch,
    handleFetchHistorical,
    handleGenerateReport,
    handleResetError,
  } = useWeather()

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Weather Reports</h1>
        <p className="subtitle">
          Powered by Weatherstack – latest, historical and rich weather insights.
        </p>
      </header>

      <main className="app-main">
        <section className="panel">
          <SearchBar
            location={location}
            onLocationChange={setLocation}
            onSearch={handleSearch}
            loading={loading}
            error={error}
            onClearError={handleResetError}
          />
        </section>

        <section className="grid two-column">
          <div className="panel">
            <h2 className="panel-title">Current Weather</h2>
            <WeatherCard
              data={currentWeather}
              additional={additionalData}
              loading={loading}
            />
          </div>

          <div className="panel">
            <h2 className="panel-title">Historical Weather</h2>
            <HistoricalWeather
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              data={historicalWeather}
              onFetchHistorical={handleFetchHistorical}
              disabled={!location}
              loading={loading}
            />
          </div>
        </section>

        <section className="panel">
          <h2 className="panel-title">Weather Report</h2>
          <ReportView
            location={location}
            current={currentWeather}
            historical={historicalWeather}
            additional={additionalData}
            selectedDate={selectedDate}
            report={report}
            onGenerate={handleGenerateReport}
            loading={loading}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Enter a city or city, country (e.g. &quot;London, UK&quot;) to get started.</p>
      </footer>
    </div>
  )
}

export default Dashboard

