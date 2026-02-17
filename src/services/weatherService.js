import axios from 'axios'

const API_BASE_URL = 'http://api.weatherstack.com'
const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY

if (!API_KEY) {
  // eslint-disable-next-line no-console
  console.warn(
    '[weatherService] VITE_WEATHERSTACK_API_KEY is not defined. Configure it in your .env file.',
  )
}

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
})

const withKey = (params = {}) => ({
  access_key: API_KEY,
  units: 'm',
  ...params,
})

const extractCommonPayload = (response) => {
  if (!response?.data) {
    throw new Error('Empty response from weather service.')
  }

  if (response.data.error) {
    throw new Error(response.data.error.info || 'Weather service returned an error.')
  }

  const { location, current } = response.data

  return {
    location,
    current,
    raw: response.data,
  }
}

export async function getCurrentWeather(location) {
  if (!location) {
    throw new Error('Location is required.')
  }

  const response = await client.get('/current', {
    params: withKey({
      query: location,
      air_quality: 1,
    }),
  })

  const payload = extractCommonPayload(response)

  const { current } = payload

  return {
    location: payload.location,
    temperature: current.temperature,
    feelslike: current.feelslike,
    humidity: current.humidity,
    wind_speed: current.wind_speed,
    wind_dir: current.wind_dir,
    pressure: current.pressure,
    uv_index: current.uv_index,
    weather_descriptions: current.weather_descriptions,
    weather_icons: current.weather_icons,
    air_quality: current.air_quality,
    raw: payload.raw,
  }
}

export async function getHistoricalWeather(location, date) {
  if (!location) {
    throw new Error('Location is required for historical weather.')
  }
  if (!date) {
    throw new Error('Date is required for historical weather.')
  }

  const response = await client.get('/historical', {
    params: withKey({
      query: location,
      historical_date: date,
      hourly: 1,
      astronomy: 1,
    }),
  })

  const { data } = response

  if (data.error) {
    throw new Error(data.error.info || 'Weather service returned an error.')
  }

  const historicalBlock =
    data.historical?.[date] || Object.values(data.historical || {})[0] || undefined

  const avgTemperature = historicalBlock?.avgtemp ?? historicalBlock?.temperature
  const summary = historicalBlock?.summary || historicalBlock?.description

  return {
    location: data.location,
    temperature: avgTemperature,
    humidity: historicalBlock?.avghumidity,
    wind_speed: historicalBlock?.hourly?.[0]?.windspeed || null,
    wind_dir: historicalBlock?.hourly?.[0]?.winddir16Point || null,
    summary: summary || 'No summary available.',
    raw: data,
  }
}

export async function getForecast(location) {
  if (!location) {
    throw new Error('Location is required for forecast.')
  }

  const response = await client.get('/forecast', {
    params: withKey({
      query: location,
      forecast_days: 3,
      hourly: 1,
    }),
  })

  if (response.data.error) {
    throw new Error(response.data.error.info || 'Failed to fetch forecast.')
  }

  return response.data
}

export async function getAdditionalFeatures(location) {
  if (!location) {
    throw new Error('Location is required.')
  }

  const response = await client.get('/current', {
    params: withKey({
      query: location,
      air_quality: 1,
    }),
  })

  if (response.data.error) {
    throw new Error(response.data.error.info || 'Failed to fetch additional features.')
  }

  const { current, location: loc, request } = response.data

  return {
    location: loc,
    air_quality: current.air_quality || null,
    request,
  }
}

