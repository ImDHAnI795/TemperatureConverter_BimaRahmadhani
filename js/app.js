const temperatureInput = document.getElementById("temperatureInput");

const fromUnit = document.getElementById("fromUnit");

const toUnit = document.getElementById("toUnit");

const convertBtn = document.getElementById("convertBtn");

const resetBtn = document.getElementById("resetBtn");

const result = document.getElementById("result");

function validateForm() {
    const isValid =
        temperatureInput.value !== "" &&
        fromUnit.value !== "" &&
        toUnit.value !== "";

    convertBtn.disabled = !isValid;
}

temperatureInput.addEventListener("input", validateForm);

fromUnit.addEventListener("change", validateForm);

toUnit.addEventListener("change", validateForm);

function convertTemperature(value, from, to) {
    if (from === to) {
        return value;
    }

    let celsius;

    switch (from) {
        case "C":
            celsius = value;
            break;

        case "F":
            celsius = ((value - 32) * 5) / 9;
            break;

        case "K":
            celsius = value - 273.15;
            break;
    }

    switch (to) {
        case "C":
            return celsius;

        case "F":
            return (celsius * 9) / 5 + 32;

        case "K":
            return celsius + 273.15;
    }
}

document.getElementById("converterForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const value = parseFloat(temperatureInput.value);

    const converted = convertTemperature(value, fromUnit.value, toUnit.value);

    result.classList.remove("hidden");

    result.innerHTML = `
${value}° ${fromUnit.value}
=
<strong>
${converted.toFixed(2)}° ${toUnit.value}
</strong>
`;
});

resetBtn.addEventListener("click", () => {
    temperatureInput.value = "";

    fromUnit.value = "";

    toUnit.value = "";

    convertBtn.disabled = true;

    result.classList.add("hidden");
});
