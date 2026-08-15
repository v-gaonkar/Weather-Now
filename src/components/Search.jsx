import { useState } from "react";

function Search({ searchWeather }) {

  const [city, setCity] = useState("");

  function handleChange(event) {

    setCity(event.target.value);

  }

  function handleSearch() {

    searchWeather(city);

  }

  return (
    <div className="search">

      <div className="search-input">

        <img
          src="/images/icon-search.svg"
          alt=""
        />

        <input
          type="text"
          placeholder="Search for a place..."
          value={city}
          onChange={handleChange}
        />

      </div>

      <button
        className="search-button"
        onClick={handleSearch}
      >
        Search
      </button>

    </div>
  );
}

export default Search;