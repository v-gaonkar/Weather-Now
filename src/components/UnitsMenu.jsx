function UnitsMenu({
  temperatureUnit,
  setTemperatureUnit,
  windUnit,
  setWindUnit,
  precipitationUnit,
  setPrecipitationUnit
}) {
  return (
    <div className="units-menu">
      <h3>
        Units
      </h3>

      <p>
        Temperature
      </p>

      <button
        type="button"
        className="unit-option"
        onClick={() => setTemperatureUnit("celsius")}
      >
        <span>
          Celsius (°C)
        </span>

        {temperatureUnit === "celsius" && (
          <span>
            &#10003;
          </span>
        )}
      </button>

      <button
        type="button"
        className="unit-option"
        onClick={() => setTemperatureUnit("fahrenheit")}
      >
        <span>
          Fahrenheit (°F)
        </span>

        {temperatureUnit === "fahrenheit" && (
          <span>
            &#10003;
          </span>
        )}
      </button>

      <p>
        Wind speed
      </p>

      <button
        type="button"
        className="unit-option"
        onClick={() => setWindUnit("kmh")}
      >
        <span>
          km/h
        </span>

        {windUnit === "kmh" && (
          <span>
            &#10003;
          </span>
        )}
      </button>

      <button
        type="button"
        className="unit-option"
        onClick={() => setWindUnit("mph")}
      >
        <span>
          mph
        </span>

        {windUnit === "mph" && (
          <span>
            &#10003;
          </span>
        )}
      </button>

      <p>
        Precipitation
      </p>

      <button
        type="button"
        className="unit-option"
        onClick={() => setPrecipitationUnit("mm")}
      >
        <span>
          Millimeters (mm)
        </span>

        {precipitationUnit === "mm" && (
          <span>
            &#10003;
          </span>
        )}
      </button>

      <button
        type="button"
        className="unit-option"
        onClick={() => setPrecipitationUnit("in")}
      >
        <span>
          Inches (in)
        </span>

        {precipitationUnit === "in" && (
          <span>
            &#10003;
          </span>
        )}
      </button>
    </div>
  );
}

export default UnitsMenu;