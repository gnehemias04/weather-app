import React from "react";
import useApi from "../hooks/useApi";

export default function SideBar({ toggle, setToggle, selectedCity, type }) {
  const { data, loading, error } = useApi(
    `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=fc4cd9fc7d6a8795a862c14864b00ffe&units=${type}`
  );
  console.log(data);
  const today = new Date();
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
  // Mon. (Monday), Tues. (Tuesday), Wed. (Wednesday), Thurs. (Thursday), Fri. (Friday), Sat. (Saturday) y Sun. (Sunday).
  const days = ["Sun", "Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"];
  if (loading) return <p>Cargando clima...</p>;
  return (
    <aside className="bg-[#1e213a]  flex flex-col w-screen h-screen overflow-hidden md:w-[30%] md:min-w-[380px] md:m-auto">
      <section className=" pt-8 w-full ">
        <header className="flex justify-around h-9 items-center mb-2">
          <button
            onClick={() => setToggle(true)}
            className="cursor-pointer bg-[#6e707a] text-gray-300 px-6 py-1 "
          >
            Search for Places
          </button>
          <img
            className="cursor-pointer bg-[#4a4c60] rounded-full h-10 p-1.5"
            src="location.svg"
            alt="location"
          />
        </header>
        <div className="relative mt-10 flex w-full justify-center  items-center overflow-hidden">
          <div className="absolute  opacity-5 w-[130%]">
            <img
              className={`w-full object-cover ${!toggle ? "flex" : "hidden"} `}
              src="Cloud-background.png"
              alt="cloud"
            />
          </div>

          <img
            className={`p-3 w-54 ${!toggle ? "flex" : "hidden"}`}
            src={`${data?.weather?.map((e) => e.icon)}.png`}
            alt=""
          />
        </div>
      </section>
      <section className="pt-20">
        <div className="flex justify-center items-center">
          <h3 className="text-8xl text-center text-gray-300 flex">
            {Math.round(data?.main ? data.main.temp : "loading")}
          </h3>
          <h4 className="text-6xl text-center text-gray-400">
            °{type === "metric" ? "C" : "F"}
          </h4>
        </div>
        <h3 className="text-gray-400 text-center text-3xl font-semibold p-8">
          {data?.weather?.map((e) => e.description)}
        </h3>
        <div className="text-gray-400 flex justify-center gap-3 p-4">
          <p>Today.</p>{" "}
          <p>
            {days[today.getDay()]}, {today.getDate()} {months[today.getMonth()]}
          </p>
        </div>
        <div className="flex text-gray-400 justify-center items-end gap-2 ">
          <img className="h-6" src="location_on.svg" alt="" />
          <p className="font-mono text-sm">{data?.name}</p>
        </div>
      </section>
    </aside>
  );
}
