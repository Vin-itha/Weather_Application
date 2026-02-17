import { useCallback, useState } from 'react'
import {
  getAdditionalFeatures,
  getCurrentWeather,
  getHistoricalWeather,
} from '../services/weatherService.js'
import { generateWeatherReport } from '../utils/reportGenerator.js'

const useWeather = () => {
  const [location, setLocation] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [currentWeather, setCurrentWeather] = useState(null)
  const [historicalWeather, setHistoricalWeather] = useState(null)
  const [additionalData, setAdditionalData] = useState(null)
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = useCallback(async () => {
    if (!location.trim()) {
      setError('Please enter a valid location (city or city, country).')
      return
    }

    setLoading(true)
    setError('')
    setReport(null)

    try {
      const [current, additional] = await Promise.all([
        getCurrentWeather(location.trim()),
        getAdditionalFeatures(location.trim()),
      ])

      setCurrentWeather(current)
      setAdditionalData({
        air_quality: current.air_quality,
        astronomy:
          additional.raw?.astronomy ||
          additional.raw?.current?.astronomy ||
          additional.raw?.location?.astronomy ||
          null,
      })
    } catch (err) {
      setError(err.message || 'Failed to fetch current weather. Please try again.')
      setCurrentWeather(null)
      setAdditionalData(null)
    } finally {
      setLoading(false)
    }
  }, [location])

  const handleFetchHistorical = useCallback(async () => {
    if (!location.trim() || !selectedDate) {
      setError('Location and date are required for historical weather.')
      return
    }

    setLoading(true)
    setError('')
    setReport(null)

    try {
      const historical = await getHistoricalWeather(location.trim(), selectedDate)
      setHistoricalWeather(historical)
    } catch (err) {
      setError(err.message || 'Failed to fetch historical weather. Please try again.')
      setHistoricalWeather(null)
    } finally {
      setLoading(false)
    }
  }, [location, selectedDate])

  const handleGenerateReport = useCallback(() => {
    if (!currentWeather) return

    const payload = {
      location,
      current: currentWeather,
      historical: historicalWeather,
      additional: additionalData,
      date: selectedDate,
    }

    const generated = generateWeatherReport(payload)
    setReport(generated)
  }, [location, currentWeather, historicalWeather, additionalData, selectedDate])

  const handleResetError = () => setError('')

  return {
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
  }
}

export default useWeather

