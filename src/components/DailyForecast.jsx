function DailyForecast({ weather, temperatureUnit }) {
  const daily = weather.data.daily;

  function getTemperature(temperature) {
    if (temperatureUnit === "fahrenheit") {
      return Math.round((temperature * 9) / 5 + 32);
    }

    return Math.round(temperature);
  }

  function getWeatherIcon(code) {
    if (code === 0) {
      return "/images/icon-sunny.webp";
    }

    if (code >= 1 && code <= 3) {
      return "/images/icon-partly-cloudy.webp";
    }

    if (code === 45 || code === 48) {
      return "/images/icon-fog.webp";
    }

    if (code >= 51 && code <= 57) {
      return "/images/icon-drizzle.webp";
    }

    if (code >= 61 && code <= 67) {
      return "/images/icon-rain.webp";
    }

    if (code >= 71 && code <= 77) {
      return "/images/icon-snow.webp";
    }

    if (code >= 80 && code <= 82) {
      return "/images/icon-rain.webp";
    }

    if (code >= 85 && code <= 86) {
      return "/images/icon-snow.webp";
    }

    if (code >= 95) {
      return "/images/icon-storm.webp";
    }

    return "/images/icon-partly-cloudy.webp";
  }

  return (
    <section className="daily-forecast">
      <h2>
        Daily forecast
      </h2>

      <div className="daily-list">
        {daily.time.map((date, index) => (
          <div
            className="daily-card"
            key={date}
          >
            <p>
              {new Date(date).toLocaleDateString(
                "en-US",
                {
                  weekday: "short"
                }
              )}
            </p>

            <img
              src={getWeatherIcon(
                daily.weather_code[index]
              )}
              alt="Weather"
            />

            <div className="daily-temperature">
              <span>
                {getTemperature(
                  daily.temperature_2m_max[index]
                )}°
              </span>

              <span>
                {getTemperature(
                  daily.temperature_2m_min[index]
                )}°
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DailyForecast;