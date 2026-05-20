



const apiKey = "YOUR_API_KEY";

const cityInput =
  document.getElementById("cityInput");

const searchBtn =
  document.getElementById("searchBtn");

const errorMessage =
  document.getElementById("errorMessage");

const currentWeather =
  document.getElementById("currentWeather");

const forecastContainer =
  document.getElementById("forecastContainer");

const cityName =
  document.getElementById("cityName");

const temperature =
  document.getElementById("temperature");

const description =
  document.getElementById("description");

const humidity =
  document.getElementById("humidity");

const wind =
  document.getElementById("wind");

const forecastCards =
  document.getElementById("forecastCards");


const getWeather = async (city) => {

  try{

    errorMessage.innerText = "";

   

    const weatherURL =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

   
    const forecastURL =
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;


    const weatherResponse =
      await fetch(weatherURL);

    
    if(!weatherResponse.ok){

      throw new Error("City not found");

    }

    const weatherData =
      await weatherResponse.json();

    
    const forecastResponse =
      await fetch(forecastURL);

    const forecastData =
      await forecastResponse.json();

    displayCurrentWeather(weatherData);

   
    displayForecast(forecastData);

  }

  catch(error){

    currentWeather.classList.add("hidden");

    forecastContainer.classList.add("hidden");

    errorMessage.innerText =
      error.message;

  }

};

const displayCurrentWeather = (data) => {

  const {
    name,
    main,
    weather,
    wind: windData
  } = data;

  cityName.innerText = name;

  temperature.innerText =
    `${Math.round(main.temp)}°C`;

  description.innerText =
    weather[0].description;

  humidity.innerText =
    `Humidity: ${main.humidity}%`;

  wind.innerText =
    `Wind Speed: ${windData.speed} m/s`;

  currentWeather.classList.remove("hidden");

};


const displayForecast = (data) => {

  forecastCards.innerHTML = "";


  const dailyForecast =
    data.list.filter(item =>
      item.dt_txt.includes("12:00:00")
    );

  dailyForecast.forEach(day => {

    const date =
      new Date(day.dt_txt);

    const forecastCard =
      document.createElement("div");

    forecastCard.classList.add(
      "forecast-card"
    );

    forecastCard.innerHTML = `
      <h3>
        ${date.toLocaleDateString("en-US", {
          weekday:"short"
        })}
      </h3>

      <p>
        ${Math.round(day.main.temp)}°C
      </p>

      <p>
        ${day.weather[0].description}
      </p>
    `;

    forecastCards.appendChild(
      forecastCard
    );

  });

  forecastContainer.classList.remove(
    "hidden"
  );

};


searchBtn.addEventListener("click", () => {

  const city =
    cityInput.value.trim();

  if(city){

    getWeather(city);

  }

});



cityInput.addEventListener(
  "keypress",
  e => {

    if(e.key === "Enter"){

      const city =
        cityInput.value.trim();

      if(city){

        getWeather(city);

      }

    }

  }
);
