function CurrentWeather({ weather, temperatureUnit }) {
  const current = weather.data.current;

  function getTemperature() {
    if (temperatureUnit === "fahrenheit") {
      return Math.round((current.temperature_2m * 9) / 5 + 32);
    }

    return Math.round(current.temperature_2m);
  }

  return (
    <section className="current-weather">
      <div className="current-location">
        <h2>
          {weather.city}, {weather.country}
        </h2>

        <p>
          Today
        </p>
      </div>

      <div className="current-temperature">
        <span>
          {getTemperature()}°
        </span>
      </div>
    </section>
  );
}

export default CurrentWeather;