function WeatherDetails({
  weather,
  temperatureUnit,
  windUnit,
  precipitationUnit
}) {
  const current = weather.data.current;

  function getTemperature(temperature) {
    if (temperatureUnit === "fahrenheit") {
      return Math.round((temperature * 9) / 5 + 32);
    }

    return Math.round(temperature);
  }

  function getWindSpeed() {
    if (windUnit === "mph") {
      return Math.round(current.wind_speed_10m * 0.621371);
    }

    return Math.round(current.wind_speed_10m);
  }

  function getPrecipitation() {
    if (precipitationUnit === "in") {
      return (current.precipitation * 0.0393701).toFixed(2);
    }

    return current.precipitation;
  }

  return (
    <section className="weather-details">
      <div className="detail-card">
        <p>
          Feels like
        </p>

        <h3>
          {getTemperature(current.apparent_temperature)}°
        </h3>
      </div>

      <div className="detail-card">
        <p>
          Humidity
        </p>

        <h3>
          {current.relative_humidity_2m}%
        </h3>
      </div>

      <div className="detail-card">
        <p>
          Wind
        </p>

        <h3>
          {getWindSpeed()} {windUnit === "mph" ? "mph" : "km/h"}
        </h3>
      </div>

      <div className="detail-card">
        <p>
          Precipitation
        </p>

        <h3>
          {getPrecipitation()} {precipitationUnit === "in" ? "in" : "mm"}
        </h3>
      </div>
    </section>
  );
}

export default WeatherDetails;