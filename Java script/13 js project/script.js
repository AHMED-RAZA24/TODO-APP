function NamazTime(event) {
    event.preventDefault(); 

    let country = document.getElementById("country").value;
    let city = document.getElementById("city").value;

    axios.get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=1`)
        .then(function (response) {
            console.log(response);

            let timings = response.data.data.timings; // 

            let NamazTiming = `
                <p>Fajr: ${timings.Fajr}</p>
                <p>Dhuhr: ${timings.Dhuhr}</p>
                <p>Asr: ${timings.Asr}</p>
                <p>Maghrib: ${timings.Maghrib}</p>
                <p>Isha: ${timings.Isha}</p>
            `;

            document.querySelector(".result").innerHTML = NamazTiming;
        })
        .catch(function (error) {
            alert("ERROR");
            console.error(error);
        });
}
