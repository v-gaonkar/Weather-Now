import { useEffect, useRef } from "react";
import UnitsMenu from "./UnitsMenu";

function Header({
  showUnits,
  setShowUnits,
  temperatureUnit,
  setTemperatureUnit,
  windUnit,
  setWindUnit,
  precipitationUnit,
  setPrecipitationUnit
}) {
  const unitsRef = useRef(null);

  function handleUnitsClick() {
    setShowUnits(!showUnits);
  }

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        unitsRef.current &&
        !unitsRef.current.contains(event.target)
      ) {
        setShowUnits(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [setShowUnits]);

  return (
    <header className="header">
      <div className="logo">
        <img
          src="/images/logo.svg"
          alt="Weather Now"
        />
      </div>

      <div
        className="units-container"
        ref={unitsRef}
      >
        <button
          type="button"
          className="units-button"
          onClick={handleUnitsClick}
        >
          <img
            src="/images/icon-units.svg"
            alt=""
          />

          <span>
            Units
          </span>

          <span className="dropdown-arrow">
            &#9662;
          </span>
        </button>

        {showUnits && (
          <UnitsMenu
            temperatureUnit={temperatureUnit}
            setTemperatureUnit={setTemperatureUnit}
            windUnit={windUnit}
            setWindUnit={setWindUnit}
            precipitationUnit={precipitationUnit}
            setPrecipitationUnit={setPrecipitationUnit}
          />
        )}
      </div>
    </header>
  );
}

export default Header;