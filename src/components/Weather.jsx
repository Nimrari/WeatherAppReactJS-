/* eslint-disable no-empty */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";
import { assets } from "./../assets/assets";

const Weather = () => {
  const inputref = useRef("");
  const [weath, setweath] = useState(false);
  const allicons = {
    "01d": assets.sunny,
    "01n": assets.clearNight,
    "02d": assets.partlycloudday,
    "02n": assets.partlycloudnight,
    "03d": assets.scatteredcloudsday,
    "03n": assets.scatteredcloudsnight,
    "04d": assets.brokencloudday  ,
    "04n": assets.brokencloudnight ,
    "09d": assets.rain,
    "09n": assets.rain,
    "10d": assets.rain,
    "10n": assets.rain,
    "11d": assets.thunderstorm,
    "11n": assets.thunderstorm,
    "13d": assets.snow,
    "13n": assets.snow,
    "50d": assets.mistsun,
    "50n": assets.mistnight,
  };

  const search = async (city) => {
    if (city === "") {
      alert("Please enter a city name to search for weather data.");
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${
        import.meta.env.VITE_API_KEY
      }&units=metric`;

      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        alert(data.message || "Failed to fetch weather data")
        return;
      }
      console.log(data);
      const icon = allicons[data.weather[0].icon] || assets.partlycloud;
      setweath(
        // data.weather[0].main === "Clouds" ? assets.clouds : assets.partlycloud

        {
          humidity: data.main.humidity,
          wind: data.wind.speed,
          temp: Math.floor(data.main.temp),
          location: data.name,
          icon: icon,
          desc: data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1),
        }
      );

      // Process the data as needed
    } catch (error) {
      console.error("Error fetching weather data:", error);
      alert("City not found, please try again.");
      setweath(false);
    }
  };

  useEffect(() => {
    search("london");
  }, []);

  return (
    <>
      <div
        className="  weather dark:bg-gradient-to-b from-[#003dc9] to-[#4a95db]
      shadow-2xl shadow-cyan-500   
      border-gray-300 rounded-md p-4    text-white h-120 w-70   md:w-96 place-self-center "
      >
        <div className="search-bar flex font-family text-amber-50 place-content-center ">
          <input
            ref={inputref}
            type="text"
            placeholder="Search"
            name="search"
            className="rounded-md   border-1 border-amber-100 text-amber-10 w-11/12 h-9 pl-5 focus:outline-none  focus:border-[#202020]"
          />
          {/* <div className="border-2 bg-[#02023d]border-amber-100 rounded-full ml-2  justify-center place-self-center place-items-center  justify-items-center text-center h-100 w- ">
            <i className="bi bi-search   text-amber-50  items-center place-content-center justify-center place-self-center place-items-center  justify-items-center text-center"></i> */}
          <div className="searchbar border-2  shadow-cyan-400/50  border-amber-100 rounded-full   text-center  w-10 h-9 flex items-center justify-center ml-2 hover:bg-amber-50 hover:text-[#0044ff] transition-colors duration-300">
            <i
              onClick={() => search(inputref.current.value)}
              className="bi bi-search font-black  text-amber-50  hover:text-[#0044ff] text-lg"
            ></i>
          </div>
        </div>
        {weath ? (
          <>
            <div className="weathercontent items-center place-items-center  ">
              {/* <img className=" mt-4 h-44 rounded-full" src={weath.icon} alt="" /> */}
              <video className="mt-4 h-40 w-96 rounded " height="" width="500" autoPlay loop muted
               src={weath.icon}>
                  Your browser does not support the video tag.

              </video>
              <p>{weath.desc}</p>
              <p className="text-5xl font-bold text-center">
                {weath.temp}
                <span className="text-[1rem] absolute mb-4">O</span>{" "}
                <span>C</span>
              </p>
              <p className="text-2xl font-medium "> {weath.location}</p>
            </div>
            <div className="weatherhumidity flex justify-between ">
              <div className="weatherleft flex ">
                <i className="bi bi-water mr-3 text-2xl"></i>
                <div>
                  <p>{weath.humidity} %</p>
                  <p>Humidity</p>
                </div>
              </div>
              <div className="weatherright flex">
                <i className="bi bi-wind mr-3 text-2xl"></i>
                <div>
                  <p>{weath.wind}  Km/h</p>
                  <p>Wind</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
          
          
          <h1 className=" flex items-center place-content-center place-items-center justify-center pt-20">......😢</h1>
          </>
        )}
      </div>
    </>
  );
};

export default Weather;
