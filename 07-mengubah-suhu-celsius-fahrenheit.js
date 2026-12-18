function temperatureConverter (input) {
    const suhu = input.suhu;
    const tipe = input.tipe;

    if (tipe === "fahrenheit") {
        const suhuCelsius = (suhu - 32) * 5 / 9;
        return{suhu: suhuCelsius, tipe: "celsius"};
    } else {
        const suhuFahrenheit = (suhu * 9 / 5) + 32;
        return {suhu: suhuFahrenheit, tipe: "fahrenheit"};
    }

}

temperatureConverter({suhu: 86, tipe: "fahrenheit"});
temperatureConverter({suhu: -5, tipe: "celsius"});
