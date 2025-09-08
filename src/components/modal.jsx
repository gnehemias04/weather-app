import React, { useState } from "react";

export default function Modal({ toggle, setToggle, onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query) return;
    const API_KEY = "fc4cd9fc7d6a8795a862c14864b00ffe";
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=3&appid=${API_KEY}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error("Error al buscar ciudades:", err);
    }
  };

  const handleSelect = (city) => {
    onSelectCity(city.name); // solo nombre
    setToggle(false);
    setQuery("");
    setResults([]);
  };

  if (!toggle) return null;

  return (
    <section className="w-screen h-screen max-h-screen bg-[#1E213A] absolute top-0 left-0 md:w-[30vw] md:min-w-[380px]">
      {/* NAV */}
      <nav className="w-full h-24 flex items-end justify-around">
        <span
          onClick={() => setToggle(false)}
          className="absolute right-10 top-6 cursor-pointer"
        >
          <img
            alt="close icon"
            width="25"
            height="25"
            className=" hover:w-7 hover:h-7"
            src="/close.svg"
          />
        </span>
        <div className="flex items-center w-[55%] max-w-[268px] h-9 bg-transparent border border-[#E7E7EB]">
          <img
            alt="Search Icon"
            width="24"
            height="24"
            className="mx-2"
            src="/search.svg"
          />
          <input
            className="bg-transparent outline-none w-[233px] h-8 pr-1 text-white"
            placeholder="search location"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <button
          onClick={handleSearch}
          className="w-20 h-9 bg-[#3C47E9] px-1 font-semibold text-base text-[#E7E7EB] hover:text-[#def341]"
        >
          Search
        </button>
      </nav>

      {/* RESULTADOS */}
      <ul className="flex flex-col items-center w-full pb-5">
        {results.map((city, i) => (
          <li
            key={i}
            onClick={() => handleSelect(city)}
            className="flex justify-between w-[70%] max-w-367px h-14 pl-2 text-base font-medium cursor-pointer text-[#E7E7EB] hover:border border-[#616475] mt-6"
          >
            <p className="flex items-center text-lg ml-2">
              {city.name}, {city.country}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
