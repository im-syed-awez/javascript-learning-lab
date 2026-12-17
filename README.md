# MERN Stack Learning Projects

A collection of small JavaScript projects I built while learning and practicing web development concepts. These projects are intentionally simple and beginner-friendly, with a focus on understanding DOM manipulation, browser APIs, timers, and API requests.

## Projects

| Project | What it does | Concepts practiced |
| --- | --- | --- |
| [Alarm Clock](./AlarmClock) | Sets an alarm and compares it with the current time. | `setInterval`, DOM events, date and time |
| [Stopwatch](./Stop-watch) | Starts, stops, and resets a timer. | Timers, state handling, DOM updates |
| [Weather App](./weather-app) | Searches for a city and displays its weather details. | API requests, `async/await`, `fetch`, JSON |
| [Current Location](./Current-Location) | Uses the browser geolocation API and queries weather data for the user's coordinates. | Geolocation, API requests, browser permissions |

## Getting Started

These projects run directly in a browser and do not require npm or a build step.

### Clone the repository

```bash
git clone https://github.com/im-syed-awez/MERN-stack-journey.git
cd MERN-stack-journey
```

### Run a project

Open any project's `index.html` file directly in your browser:

- Alarm Clock: `AlarmClock/index.html`
- Stopwatch: `Stop-watch/index.html`
- Weather App: `weather-app/index.html`
- Current Location: `Current-Location/index.html`

For a more consistent development experience, open the repository in VS Code and use the Live Server extension, then open the desired `index.html` file.

## API and Location Permissions

The Weather App and Current Location projects use the WeatherAPI service. The API key is stored in their JavaScript files for learning purposes. Before publishing an application publicly, replace the test key with your own key and keep it out of client-side source code by using a backend or serverless proxy.

The Current Location project requires browser permission to access location and works best when served from a local server or HTTPS.

## Project Structure

```text
.
├── AlarmClock/
├── Current-Location/
├── Stop-watch/
├── weather-app/
├── LICENSE
└── README.md
```

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser APIs
- WeatherAPI

## Author

Built by **Awez Syed** as part of my MERN stack and web development learning journey.

- Email: syedawez9022@gmail.com

## License

This project is licensed under the [MIT License](./LICENSE).
