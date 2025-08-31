let apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
let apiKey = "06360d9985a6b7b6d86762bab32d9e2b";

let searchCity = document.querySelector(".search input");
let searchBtn = document.querySelector(".search button");

async function getWeatherData(city) {
    let response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        let data = await response.json();

        // console.log(data);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        let weather = data.weather[0].main;

        if (weather == "Clear") {
            document.querySelector(".weather-icon").src = "images/clear.png";
        } else if (weather == "Snow") {
            document.querySelector(".weather-icon").src = "images/snow.png";
        } else if (weather == "Rain") {
            document.querySelector(".weather-icon").src = "images/rain.png";
        } else if (weather == "Clouds") {
            document.querySelector(".weather-icon").src = "images/clouds.png";
        } else if (weather == "Mist") {
            document.querySelector(".weather-icon").src = "images/mist.png";
        } else if (weather == "Drizzle") {
            document.querySelector(".weather-icon").src = "images/drizzle.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchBtn.onclick = () => getWeatherData(searchCity.value);