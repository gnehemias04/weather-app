import React from "react";
import useApi from "../hooks/useApi";

// Días y meses abreviados en inglés
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Agrupa los 40 registros de 3 horas por día
function groupByDays(list) {
  if (!list) return [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Fechas de mañana y próximos 4 días
  const dates = [];
  for (let i = 1; i <= 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }

  const dayGroups = dates.map(() => []);

  list.forEach((item) => {
    const itemDate = new Date(item.dt * 1000);
    itemDate.setHours(0, 0, 0, 0);

    dates.forEach((date, index) => {
      if (itemDate.getTime() === date.getTime()) {
        dayGroups[index].push(item);
      }
    });
  });

  return dayGroups
    .map((items, idx) => {
      if (items.length === 0) return null;
      const temps = items.map((i) => i.main.temp);
      const tempMax = Math.round(Math.max(...temps));
      const tempMin = Math.round(Math.min(...temps));
      const icon = items[0].weather[0].icon;

      const date = dates[idx];
      const dayName = days[date.getDay()];
      const dayNumber = date.getDate();
      const monthName = months[date.getMonth()];

      return { dayName, dayNumber, monthName, tempMax, tempMin, icon };
    })
    .filter((d) => d !== null);
}

export default function Cards({ selectedCity, type, setType }) {
  const { data, loading, error } = useApi(
    `https://api.openweathermap.org/data/2.5/forecast?q=${selectedCity}&appid=fc4cd9fc7d6a8795a862c14864b00ffe&units=${type}`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;

  const dailyForecast = groupByDays(data?.list);

  return (
    <section className="w-full max-w-sm px-5 mt-12 md:w-full md:max-w-none md:m-auto md:flex md:flex-col md:items-center md:justify-center">
      <div className="pt-2 pb-4 w-full flex justify-end gap-2">
        <button
          onClick={() => setType("metric")}
          className={`cursor-pointer w-10 h-10 pr-1 pt-1 text-center text-xl font-bold ${
            type === "metric"
              ? "bg-[#E7E7EB] text-[#110E3C] "
              : "bg-[#585676] text-[#E7E7EB] "
          } rounded-full`}
        >
          °C
        </button>
        <button
          onClick={() => setType("imperial")}
          className={`cursor-pointer w-10 h-10 pr-1 pt-1 text-center text-xl font-bold ${
            type === "imperial"
              ? "bg-[#E7E7EB] text-[#110E3C]"
              : "bg-[#585676] text-[#E7E7EB]"
          }   rounded-full`}
        >
          °F
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 place-items-center">
        {dailyForecast.map((day, index) => (
          <div
            key={index}
            className="w-[7.5rem] h-40 bg-[#1E213A] flex flex-col items-center justify-center text-[#E7E7EB] text-base font-medium"
          >
            <h3 className="mb-2">
              {index === 0
                ? `Tomorrow`
                : `${day.dayName}, ${day.dayNumber} ${day.monthName}`}
            </h3>
            <span className="flex items-center justify-center w-14 h-16">
              <img
                alt="condition"
                width="56"
                height="64"
                className="w-full h-full object-contain"
                src={`${day.icon}.png`}
              />
            </span>
            <div className="flex gap-2 mt-2">
              <p>
                {day.tempMax}°{type === "metric" ? "C" : "F"}
              </p>
              <p className="text-[#A09FB1]">
                {day.tempMin}°{type === "metric" ? "C" : "F"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
