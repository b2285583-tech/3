
console.log("===== 1. ВРЕМЯ ГОДА =====");

let month = prompt("Введите название месяца:");

switch (month.toLowerCase()) {
    case "декабрь":
    case "январь":
    case "февраль":
        console.log("Зима");
        break;
    case "март":
    case "апрель":
    case "май":
        console.log("Весна");
        break;
    case "июнь":
    case "июль":
    case "август":
        console.log("Лето");
        break;
    case "сентябрь":
    case "октябрь":
    case "ноябрь":
        console.log("Осень");
        break;
    default:
        console.log("Неверный месяц");
}


console.log("===== 2. КОНВЕРТЕР ВАЛЮТ =====");

let rub = Number(prompt("Введите сумму в рублях:"));
let currency = prompt("Введите валюту (usd, eur, kzt):");

switch (currency.toLowerCase()) {
    case "usd":
        console.log("Результат:", rub / 80, "USD");
        break;
    case "eur":
        console.log("Результат:", rub / 90, "EUR");
        break;
    case "kzt":
        console.log("Результат:", rub * 6, "KZT");
        break;
    default:
        console.log("Неизвестная валюта");
}


console.log("===== 3. ТЕРНАРНЫЙ ОПЕРАТОР =====");

let number = Number(prompt("Введите число:"));

let result = number > 100
    ? "Число больше 100"
    : "Число 100 и меньше";

console.log(result);


console.log("===== 4. ПРОПУСК В КЛУБ =====");

let age = Number(prompt("Введите возраст:"));
let permission = confirm("Есть ли разрешение родителей?");

let access = age >= 18 && permission
    ? "Проходи"
    : "Не пускаем";

console.log(access);


console.log("===== 5. КАМЕНЬ, НОЖНИЦЫ, БУМАГА =====");

let user = Number(prompt("Выбери: 0 — камень, 1 — ножницы, 2 — бумага"));

let computer = Math.floor(Math.random() * 3);

let choices = ["Камень", "Ножницы", "Бумага"];

console.log("Ты:", choices[user]);
console.log("Компьютер:", choices[computer]);

if (user < 0 || user > 2 || !Number.isInteger(user)) {
    console.log("Неверный выбор");
} else if (user === computer) {
    console.log("Ничья!");
} else if (
    (user === 0 && computer === 1) ||
    (user === 1 && computer === 2) ||
    (user === 2 && computer === 0)
) {
    console.log("Ты победил!");
} else {
    console.log("Компьютер победил!");
}
