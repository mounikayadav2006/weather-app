function getWeather() {
    let city = document.getElementById("city").value;

    // SAMPLE OUTPUT (same as your PDF)
    document.getElementById("cityName").innerText = "City: " + city;
    document.getElementById("temp").innerText = "Temperature: 26.61 °C";
    document.getElementById("condition").innerText = "Condition: clear sky";
}