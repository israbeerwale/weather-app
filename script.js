
async function getWeather(){
    const city=document.querySelector("#cityInput").value;
    if(city ===""){
        alert("please enter a city name");
        return;
    }


    try{

        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
        const geoResponse=await fetch(geoURL);
        const geoData=await geoResponse.json();
        if(!geoData.results){
            alert("city not found");
            return;
        }
        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const cityName = geoData.results[0].name;
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`;
        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();
        document.getElementById("cityName").innerText = cityName;
        document.getElementById("temperature").innerText = `Temperature:${weatherData.current.temperature_2m}\u00B0C`;
        document.getElementById("humidity").innerText = `Humidity:${weatherData.current.relative_humidity_2m}%`;
        document.getElementById("description").innerText = "weather data fetched successfully";
    }catch(error){
        console.log(error);
        alert("something went wrong");
    }

}

        



  