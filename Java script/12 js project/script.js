function weatherapi() {

    let city = document.getElementById("inp").value;

    fetch(`https://api.weatherapi.com/v1/current.json?key=cd973cb55ab44bf987561141253110&q=${city}&aqi=yes`)
        .then(function (response) {
            return response.json();
        })
        .then(function (apiData) {

            let weather = `
                <div>
                    <img src="https:${apiData.current.condition.icon}">
                    <h1>${apiData.current.condition.text} (${apiData.current.temp_c}°C)</h1>
                </div>
                <div>
                    <p>Location: <b>${apiData.location.name}, ${apiData.location.region}, ${apiData.location.country}</b></p>
                    <p>Feels Like: <b>${apiData.current.feelslike_c}°C</b></p>
                    <p>Wind: <b>${apiData.current.wind_kph} kph</b></p>
                    <p>Humidity: <b>${apiData.current.humidity}%</b></p>
                </div>
            `;

            document.querySelector('.weatherapi').innerHTML = weather;
        })
        .catch(function (error) {
            document.querySelector(".weatherapi").innerHTML =
                `<p style="color:red;">"${city}" city not found!</p>`;
        });
}
