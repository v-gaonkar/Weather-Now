import { useState } from "react";

function HourlyForecast({ weather, temperatureUnit }) {
  const hourly = weather.data.hourly;
  const [selectedDay, setSelectedDay] = useState(0);

  const days = [];

  hourly.time.forEach((time) => {
    const day = time.substring(0, 10);

    if (!days.includes(day)) {
      days.push(day);
    }
  });

  function getTemperature(temperature) {
    if (temperatureUnit === "fahrenheit") {
      return Math.round((temperature * 9) / 5 + 32);
    }

    return Math.round(temperature);
  }

  function getDayName(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString(
      "en-US",
      {
        weekday: "long"
      }
    );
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

  const selectedDate = days[selectedDay];

  const selectedHours = hourly.time
    .map((time, index) => {
      return {
        time: time,
        temperature: hourly.temperature_2m[index],
        weatherCode: hourly.weather_code[index]
      };
    })
    .filter((hour) => {
      return hour.time.startsWith(selectedDate);
    });

  return (
    <section className="hourly-forecast">
      <div className="hourly-header">
        <h2>
          Hourly forecast
        </h2>

        <select
          value={selectedDay}
          onChange={(event) => {
            setSelectedDay(Number(event.target.value));
          }}
        >
          {days.map((day, index) => (
            <option
              key={day}
              value={index}
            >
              {getDayName(day)}
            </option>
          ))}
        </select>
      </div>

      <div className="hourly-list">
        {selectedHours.map((hour) => (
          <div
            className="hourly-card"
            key={hour.time}
          >
            <p>
              {new Date(
                `${hour.time.substring(0, 10)}T${hour.time.substring(11)}`
              ).toLocaleTimeString(
                "en-US",
                {
                  hour: "numeric"
                }
              )}
            </p>

            <img
              src={getWeatherIcon(hour.weatherCode)}
              alt="Weather"
            />

            <strong>
              {getTemperature(hour.temperature)}°
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;