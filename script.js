function updatePrice() {
let service = document.querySelector('[name="service"]:checked').value;
let quantity = +document.getElementById("quantity").value;

document.getElementById("options").hidden = service !== "2";
document.getElementById("properties").hidden = service !== "3";

let price = 5;

if (service === "2")
    price = +document.getElementById("printOption").value;

if (service === "3")
    price = document.querySelector('[name="scan"]:checked').value === "color" ? 18 : 8;

document.getElementById("result").textContent =
    quantity > 0 ? "Стоимость: " + price * quantity + " руб." : "Введите правильное количество";

}

document.querySelectorAll("input, select").forEach(element =>
element.addEventListener("change", updatePrice)
);

document.getElementById("quantity").addEventListener("input", updatePrice);

updatePrice();
