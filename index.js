

let button = document.getElementById("btn")

let apikey = "5847c7e33b5f07ff5d5adfa40f7892c9"

let cityData = []



//debounce
let cityInput = document.getElementById("cityInput");

let timer;

cityInput.addEventListener("input", function () {

    clearTimeout(timer);

    timer = setTimeout(function () {
        button.click()
    }, 500);

});



function getWeatherEmoji(condition) {

    if (condition === "clear sky") {
        return "☀️";
    } else if (condition === "few clouds") {
        return "🌤️";
    } else if (condition === "scattered clouds") {
        return "⛅";
    } else if (condition === "broken clouds") {
        return "🌥️";
    } else if (condition === "overcast clouds") {
        return "☁️";
    } else if (condition === "light rain") {
        return "🌦️";
    } else if (condition === "moderate rain") {
        return "🌧️";
    } else if (condition === "heavy intensity rain") {
        return "🌧️";
    } else if (condition === "thunderstorm") {
        return "⛈️";
    } else if (condition === "snow") {
        return "❄️";
    } else {
        return "";
    }



}

button.addEventListener("click", async function () {


    document.getElementById("error").textContent = "";

    let city = document.getElementById("cityInput").value

    try {


        let api = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)


        if (!api) {
            throw new Error("API Error occured")
        }


        let result = await api.json()
        cityData.push(result)

        console.log(result)

        let cityname = document.getElementById("city")
        cityname.textContent = "City: " + result.name + ", " + result.sys.country;

        let temp = document.getElementById("temp")
        temp.textContent = "Temperature: " + Math.round(result.main.temp) + "°C";

        let feelsLike = document.getElementById("feelsLike")
        feelsLike.textContent = "Feels like: " + Math.round(result.main.feels_like) + "°C";

        let description = document.getElementById("description")
        description.textContent = result.weather[0].description;

        let humidity = document.getElementById("humidity")
        humidity.textContent = "Humidity: " + result.main.humidity + "%";

        let windSpeed = document.getElementById("windSpeed")
        windSpeed.textContent = "Wind: " + (result.wind.speed * 3.6).toFixed(1) + " km/h";


        let condition = result.weather[0].description;

        const weatherEmoji = document.getElementById("emoji");

        weatherEmoji.textContent = getWeatherEmoji(condition);

    } catch (error) {
        document.getElementById("error").textContent = "Error: searched city is not available"

        console.log(error.message)

    }



    let forcast = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apikey}`)


    try {

        if (!forcast.ok) {
            throw new Error("forcast Error")
        }
        let forcastResult = await forcast.json()

        // day1
        let forcastdate1 = forcastResult.list[1].dt_txt
        let date1 = forcastdate1.split(" ")[0].split("-").reverse().join("-")



        let tempforcast1 = Math.round(forcastResult.list[1].main.temp) + "°C"


        let forcastdescrp1 = forcastResult.list[1].weather[0].description
        let emoji1 = getWeatherEmoji(forcastdescrp1)

        let day1 = document.getElementById("day1").innerHTML = ` 
                <ul style="list-style-type: none">
                    <li>${date1}</li>
                      <li style="font-size:30px">${emoji1}</li>
                    <li style="font-size:30px">${tempforcast1}</li>
                    <li>${forcastdescrp1}</li>
                </ul>`

        //day2
        let forcastdate2 = forcastResult.list[9].dt_txt
        let date2 = forcastdate2.split(" ")[0].split("-").reverse().join("-")


        let tempforcast2 = Math.round(forcastResult.list[9].main.temp) + "°C"


        let forcastdescrp2 = forcastResult.list[9].weather[0].description
        let emoji2 = getWeatherEmoji(forcastdescrp2)

        let day2 = document.getElementById("day2").innerHTML = ` 
                <ul style="list-style-type: none">
                    <li>${date2}</li>
                     <li style="font-size:30px">${emoji2}</li>

                    <li style="font-size:30px">${tempforcast2}</li>
                    <li>${forcastdescrp2}</li>
                </ul>`

        //day3

        let forcastdate3 = forcastResult.list[17].dt_txt
        let date3 = forcastdate3.split(" ")[0].split("-").reverse().join("-")

        let tempforcast3 = Math.round(forcastResult.list[17].main.temp) + "°C"


        let forcastdescrp3 = forcastResult.list[17].weather[0].description
        let emoji3 = getWeatherEmoji(forcastdescrp3)
        let day3 = document.getElementById("day3").innerHTML = ` 
                <ul style="list-style-type: none">
                    <li>${date3}</li>
                    <li style="font-size:30px">${emoji3}</li>
                    <li style="font-size:30px">${tempforcast3}</li>
                    <li>${forcastdescrp3}</li>

                </ul>`

        // day4
        let forcastdate4 = forcastResult.list[25].dt_txt
        let date4 = forcastdate4.split(" ")[0].split("-").reverse().join("-")

        let tempforcast4 = Math.round(forcastResult.list[25].main.temp) + "°C"


        let forcastdescrp4 = forcastResult.list[25].weather[0].description
        let emoji4 = getWeatherEmoji(forcastdescrp4)
        let day4 = document.getElementById("day4").innerHTML = ` 
                <ul style="list-style-type: none">
                    <li>${date4}</li>

                    <li style="font-size:30px">${emoji4}</li>
                    <li style="font-size:30px">${tempforcast4}</li>
                    <li>${forcastdescrp4}</li>
                </ul>`


        //day5

        let forcastdate5 = forcastResult.list[33].dt_txt
        let date5 = forcastdate5.split(" ")[0].split("-").reverse().join("-")

        let tempforcast5 = Math.round(forcastResult.list[33].main.temp) + "°C"


        let forcastdescrp5 = forcastResult.list[33].weather[0].description
        let emoji5 = getWeatherEmoji(forcastdescrp5)
        let day5 = document.getElementById("day5").innerHTML = ` 
                <ul style="list-style-type: none">
                    <li>${date5}</li>
                     <li style="font-size:30px">${emoji5}</li>
                    <li style="font-size:30px">${tempforcast5}</li>
                    <li>${forcastdescrp5}</li>
                </ul>`

    } catch (error) {
        console.log(error);

    }



})






function favouriteBtn() {

    let favouriteBox = document.getElementById("favouriteBox")

    cityData.forEach((item) => {
        if (!favouriteBox.innerHTML.includes(item.name)) {
            favouriteBox.innerHTML += `
            <button>${item.name}</button>
        `;
        }



    });


    localStorage.setItem("cities", JSON.stringify(cityData));

}

let darkMode = document.getElementById("darkmode");

let isDark = false;

darkMode.addEventListener("click", function () {

    if (isDark === false) {

        document.body.classList.add("dark-mode");

        darkMode.innerText = "☀ White Mode";

        isDark = true;

    } else {

        document.body.classList.remove("dark-mode");

        darkMode.innerText = "⏾ Dark Mode";

        isDark = false;

    }

});


