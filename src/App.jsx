import { useState } from "react";
import Header from "./components/Header";
import Search from "./components/Search";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import DailyForecast from "./components/DailyForecast";
import HourlyForecast from "./components/HourlyForecast";
import Loading from "./components/Loading";
import Error from "./components/Error";
import NoResults from "./components/NoResults";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [showUnits, setShowUnits] = useState(false);

  const [temperatureUnit, setTemperatureUnit] = useState("celsius");
  const [windUnit, setWindUnit] = useState("kmh");
  const [precipitationUnit, setPrecipitationUnit] = useState("mm");

  async function searchWeather(city) {
    if (city.trim() === "") {
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const locationResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );

      const locationData = await locationResponse.json();

      if (!locationData.results) {
        setWeather(null);
        setError(true);
        return;
      }

      const location = locationData.results[0];

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&forecast_days=7&timezone=auto`
      );

      const weatherData = await weatherResponse.json();

      setWeather({
        city: location.name,
        country: location.country,
        data: weatherData
      });
    } catch (error) {
      console.log(error);
      setWeather(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <Header
        showUnits={showUnits}
        setShowUnits={setShowUnits}
        temperatureUnit={temperatureUnit}
        setTemperatureUnit={setTemperatureUnit}
        windUnit={windUnit}
        setWindUnit={setWindUnit}
        precipitationUnit={precipitationUnit}
        setPrecipitationUnit={setPrecipitationUnit}
      />

      <main>
        <h1>How's the sky looking today?</h1>

        <Search searchWeather={searchWeather} />

        {loading && <Loading />}

        {error && <Error />}

        {!loading && !error && !weather && <NoResults />}

        {weather && (
          <>
            <CurrentWeather
              weather={weather}
              temperatureUnit={temperatureUnit}
            />

            <WeatherDetails
              weather={weather}
              temperatureUnit={temperatureUnit}
              windUnit={windUnit}
              precipitationUnit={precipitationUnit}
            />

            <DailyForecast
              weather={weather}
              temperatureUnit={temperatureUnit}
            />

            <HourlyForecast
              weather={weather}
              temperatureUnit={temperatureUnit}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;