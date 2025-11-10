let html_date = document.getElementById("date")
let html_day = document.getElementById("day")
let html_month = document.getElementById("month")
let html_year = document.getElementById("year")

let today = new Date()
let day = today.getDay()
let date = today.getDate()
let month = today.getMonth()
let year = today.getFullYear()

let arrayDays = [
    "Воскресенье",
    "Понедельник", 
    "Вторник",
    "Среда",
    "Четверг",
    "Пятница",
    "Суббота"
]

let arrayMonths = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
]

html_date.innerHTML = date
html_day.innerHTML = arrayDays[day]
html_month.innerHTML = arrayMonths[month]
html_year.innerHTML = year
