import React from 'react'
import { copyReportToClipboard, downloadReportAsPdf } from '../utils/reportGenerator.js'

const ReportView = ({
  location,
  current,
  historical,
  additional,
  selectedDate,
  report,
  onGenerate,
  loading,
}) => {
  const hasData = Boolean(location && current)

  const handleGenerate = () => {
    if (!hasData || loading) return
    onGenerate()
  }

  const handleCopy = async () => {
    if (!report?.text) return
    await copyReportToClipboard(report.text)
  }

  const handleDownload = () => {
    if (!report?.text) return
    downloadReportAsPdf(report.text, location || 'weather-report')
  }

  return (
    <div className="report-section">
      <div className="report-actions">
        <button
          type="button"
          className="primary-btn"
          onClick={handleGenerate}
          disabled={!hasData || loading}
        >
          {report ? 'Regenerate Report' : 'Generate Report'}
        </button>

        <button
          type="button"
          className="secondary-btn"
          onClick={handleCopy}
          disabled={!report}
        >
          Copy to Clipboard
        </button>

        <button
          type="button"
          className="secondary-btn"
          onClick={handleDownload}
          disabled={!report}
        >
          Download as PDF
        </button>
      </div>

      {!hasData && (
        <p className="muted-text">
          Once you have current weather (and optionally historical data), generate a structured
          report here.
        </p>
      )}

      {report && (
        <article className="report-card" aria-label="Weather report">
          <pre className="report-pre">{report.text}</pre>

          <section className="report-meta">
            <h3>Report Metadata</h3>
            <dl className="metric-list">
              <div>
                <dt>Location</dt>
                <dd>{location || 'N/A'}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{selectedDate || report.generatedAt}</dd>
              </div>
              <div>
                <dt>Includes Historical</dt>
                <dd>{historical ? 'Yes' : 'No'}</dd>
              </div>
              <div>
                <dt>Additional Features</dt>
                <dd>{additional ? 'Included' : 'None'}</dd>
              </div>
            </dl>
          </section>
        </article>
      )}
    </div>
  )
}

export default ReportView

