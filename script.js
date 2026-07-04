const clock = document.getElementById("clock");
const date = document.getElementById("date");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

function updateClock() {
    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString("id-ID");

    date.innerHTML = now.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

setInterval(updateClock, 1000);
updateClock();

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Masukkan nama kota.");
        return;
    }

    getWeather(city);

});

cityInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        searchBtn.click();

    }

});

async function getWeather(city){

    try{

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if(!geoData.results){

            alert("Kota tidak ditemukan.");

            return;

        }

        const lokasi = geoData.results[0];

        document.getElementById("cityName").innerHTML = lokasi.name;

        document.getElementById("lat").innerHTML = lokasi.latitude.toFixed(2);

        document.getElementById("lon").innerHTML = lokasi.longitude.toFixed(2);

        const weatherResponse = await fetch(

            `https://api.open-meteo.com/v1/forecast?latitude=${lokasi.latitude}&longitude=${lokasi.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`

        );

        const weather = await weatherResponse.json();

        document.getElementById("temperature").innerHTML =
            weather.current.temperature_2m;

        document.getElementById("humidity").innerHTML =
            weather.current.relative_humidity_2m + " %";

        document.getElementById("wind").innerHTML =
            weather.current.wind_speed_10m + " km/h";

        const code = weather.current.weather_code;

        const icon = document.querySelector(".weather-icon");

        const desc = document.getElementById("description");

        if(code===0){

            icon.innerHTML="☀️";
            desc.innerHTML="Cerah";

        }
        else if(code>=1 && code<=3){

            icon.innerHTML="⛅";
            desc.innerHTML="Berawan";

        }
        else if(code>=45 && code<=48){

            icon.innerHTML="🌫️";
            desc.innerHTML="Berkabut";

        }
        else if(code>=51 && code<=67){

            icon.innerHTML="🌦️";
            desc.innerHTML="Gerimis";

        }
        else if(code>=71 && code<=77){

            icon.innerHTML="❄️";
            desc.innerHTML="Salju";

        }
        else if(code>=80 && code<=82){

            icon.innerHTML="🌧️";
            desc.innerHTML="Hujan";

        }
        else if(code>=95){

            icon.innerHTML="⛈️";
            desc.innerHTML="Badai Petir";

        }
        else{

            icon.innerHTML="☁️";
            desc.innerHTML="Berawan";

        }

    }

    catch(error){

        console.log(error);

        alert("Terjadi kesalahan mengambil data cuaca.");

    }

}

getWeather("Jakarta");