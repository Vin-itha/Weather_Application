import jsPDF from 'jspdf'

export function buildWeatherReportPayload({ location, current, historical, additional, date }) {
  const now = new Date()

  const payload = {
    meta: {
      generatedAt: now.toISOString(),
      location: location || current?.location?.name || null,
      hasHistorical: Boolean(historical),
      hasAdditional: Boolean(additional),
    },
    current,
    historical,
    additional,
    date: date || now.toISOString().split('T')[0],
  }

  return payload
}

export function formatWeatherReportText(payload) {
  const { meta, current, historical, additional, date } = payload

  const locName =
    meta.location ||
    current?.location?.name ||
    historical?.location?.name ||
    'Unknown location'
  const locRegion =
    current?.location?.region || historical?.location?.region || current?.location?.country

  const lines = []

  lines.push('Weather Report')
  lines.push('==============')
  lines.push(`Location: ${locName}${locRegion ? `, ${locRegion}` : ''}`)
  lines.push(`Date: ${date}`)
  lines.push('')

  if (current) {
    lines.push('Current Weather')
    lines.push('---------------')
    lines.push(`Temperature: ${current.temperature} °C (Feels like ${current.feelslike} °C)`)
    lines.push(`Humidity: ${current.humidity} %`)
    lines.push(`Wind: ${current.wind_speed} km/h ${current.wind_dir}`)
    lines.push(`Pressure: ${current.pressure} mb`)
    lines.push(`UV Index: ${current.uv_index}`)
    if (current.weather_descriptions?.length) {
      lines.push(`Summary: ${current.weather_descriptions[0]}`)
    }
    lines.push('')
  }

  if (historical) {
    lines.push('Historical Weather')
    lines.push('------------------')
    lines.push(`Average Temperature: ${historical.temperature} °C`)
    lines.push(`Humidity: ${historical.humidity} %`)
    if (historical.wind_speed != null) {
      lines.push(`Wind: ${historical.wind_speed} km/h ${historical.wind_dir || ''}`.trim())
    }
    if (historical.summary) {
      lines.push(`Summary: ${historical.summary}`)
    }
    lines.push('')
  }

  if (current && historical) {
    const diff = current.temperature - historical.temperature
    const trendArrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '→'
    lines.push('Comparison (Current vs Historical)')
    lines.push('---------------------------------')
    lines.push(
      `Temperature difference: ${diff.toFixed(
        1,
      )} °C ${trendArrow} (current vs historical for selected date)`,
    )
    lines.push('')
  } else {
    lines.push('Comparison (Current vs Historical):')
    lines.push('- Not available (missing data).')
    lines.push('')
  }

  if (additional) {
    lines.push('Additional Insights')
    lines.push('-------------------')
    if (additional.air_quality) {
      lines.push(
        `Air Quality: US EPA Index ${additional.air_quality['us-epa-index']}, GB Defra Index ` +
          `${additional.air_quality['gb-defra-index']}`,
      )
    }
    if (additional.astronomy) {
      lines.push(
        `Astronomy: Sunrise at ${additional.astronomy.sunrise}, Sunset at ${additional.astronomy.sunset}`,
      )
    }
    lines.push('')
  } else {
    lines.push('Additional Insights:')
    lines.push('- No additional weather features available for this request.')
    lines.push('')
  }

  return lines.join('\n')
}

export function generateWeatherReport(input) {
  const payload = buildWeatherReportPayload(input)
  const text = formatWeatherReportText(payload)

  return {
    json: payload,
    text,
    generatedAt: payload.meta.generatedAt,
  }
}

export async function copyReportToClipboard(text) {
  if (!navigator.clipboard) {
    // Fallback – swallow silently in non-browser environments
    return
  }

  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // ignore clipboard errors; UI will still show report
  }
}

export function downloadReportAsPdf(text, filename = 'weather-report') {
  const doc = new jsPDF({
    unit: 'pt',
    format: 'a4',
  })

  const margin = 40
  const maxWidth = doc.internal.pageSize.getWidth() - margin * 2

  const lines = doc.splitTextToSize(text, maxWidth)

  let y = margin
  lines.forEach((line) => {
    if (y > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage()
      y = margin
    }
    doc.text(line, margin, y)
    y += 16
  })

  const safeName = filename.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  doc.save(`${safeName || 'weather-report'}.pdf`)
}

