
function getPrices() {
    return {
        services: [5, 5, 8],
        printOptions: {
            paper1: 5,
            paper2: 10,
            paper3: 25
        },
        colorScan: 10
    };
}


function updatePrice() {
    let prices = getPrices();

    let quantity = Number(
        document.getElementById("quantity").value
    );

    let services = document.getElementsByName("service");
    let service = "";

    services.forEach(function(radio) {
        if (radio.checked) {
            service = radio.value;
        }
    });

    let options = document.getElementById("options");
    let properties = document.getElementById("properties");

    // Показываем нужные дополнительные элементы
    options.hidden = service !== "2";
    properties.hidden = service !== "3";

    let price = 0;

    if (service === "1") {
        price = prices.services[0];
    }

    if (service === "2") {
        let select = document.getElementById("printOption");
        price = Number(select.value);
    }

    if (service === "3") {
        price = prices.services[2];

        let scan = documant.querySlector('input[name="scan]:cheked');

        if (scan.value==="color) {
            price += prices.colorScan;
        }
    }

    let result = document.getElementById("result");

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        result.textContent = "Введите правильное количество";
    } else {
        result.textContent =
            "Стоимость: " + (price * quantity) + " руб.";
    }
}


// Запуск программы после загрузки страницы
window.addEventListener("DOMContentLoaded", function() {

    let services = document.getElementsByName("service");

    services.forEach(function(radio) {
        radio.addEventListener("change", updatePrice);
    });

    document.getElementById("quantity")
        .addEventListener("input", updatePrice);

    document.getElementById("printOption")
        .addEventListener("change", updatePrice);

    document.getElementById('input'[name="scan"]').forEach(function(radio){
        radio.addEventListener("change", updatePrice);

    updatePrice();
});
