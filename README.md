## Weather Reports App (Weatherstack + React)

This is a front-end weather reporting application built with React and Vite that integrates with the **Weatherstack API** to provide:

- **Current weather**
- **Historical weather** (by date)
- **Additional features** (air quality, astronomy where available)
- **Structured weather reports** with options to **copy** and **download as PDF**.

The project follows a clean, modular structure with a dedicated service layer, custom hooks, and a report generation utility.

---

### Project Structure

```text
weather-app/
├── public/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── HistoricalWeather.jsx
│   │   └── ReportView.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── utils/
│   │   └── reportGenerator.js
│   ├── hooks/
│   │   └── useWeather.js
│   ├── pages/
│   │   └── Dashboard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── .env
├── .env.example
├── package.json
└── README.md
```

---

### Environment Variables

Create a `.env` file in the project root (you can copy from `.env.example`) and set your Weatherstack API key:

```bash
VITE_WEATHERSTACK_API_KEY=your_weatherstack_api_key_here
```

> **Note**: The API key is read via `import.meta.env.VITE_WEATHERSTACK_API_KEY` in `weatherService.js`. Never commit real secrets.

---

### Available Features

- **Location Search**
  - Search by city or `city, country` (e.g. `London` or `London, UK`).
  - Input validation and user-friendly error messages.

- **Current Weather**
  - Temperature, feels-like, humidity, wind speed/direction, pressure, UV index.
  - Weather description and icon.
  - Air quality and astronomy data when available.

- **Historical Weather**
  - Select a date and fetch historical metrics for the same location.
  - Average temperature, humidity, wind, and a short summary.

- **Weather Report Generation**
  - Builds a structured report including:
    - Location
    - Date
    - Current weather
    - Historical weather
    - Comparison (current vs historical)
    - Additional insights (air quality, astronomy, etc.)
  - Actions:
    - **Generate / regenerate report**
    - **Copy report to clipboard**
    - **Download report as PDF** (via `jsPDF`)

---

### Running the App

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open the URL shown in the terminal (typically `http://localhost:5173`).

---

### Implementation Notes

- **Frontend framework**: React (functional components + hooks) on top of Vite.
- **Service layer**: `weatherService.js` encapsulates all Weatherstack HTTP calls.
- **State management**: `useWeather.js` centralizes state and side-effects for:
  - Fetching current and historical weather
  - Managing loading and error states
  - Generating structured reports
- **Report utility**: `reportGenerator.js` returns both:
  - Structured JSON payload
  - Human-readable text used in the UI, clipboard, and PDF.

This app is ready for deployment to platforms like Vercel or Netlify once you configure your production `.env` and build with:

```bash
npm run build
```

