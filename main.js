// ЗАДАЧА-2
let testScore = prompt("Введите баллы за тест (0–50):")
let homeworkScore = prompt("Введите баллы за домашнее задание (0–30):")
let attendanceScore = prompt("Введите баллы за посещаемость (0–20):")


testScore = Number(testScore)
homeworkScore = Number(homeworkScore)
attendanceScore = Number(attendanceScore)


if (isNaN(testScore) || isNaN(homeworkScore) || isNaN(attendanceScore)) {
    console.log("Ошибка: все значения должны быть числами")
} 
else if (testScore < 0 || homeworkScore < 0 || attendanceScore < 0) {
    console.log("Ошибка: баллы не могут быть отрицательными")
} 
else if (testScore > 50 || homeworkScore > 30 || attendanceScore > 20) {
    console.log("Ошибка: баллы превышают максимальные значения")
} 
else {
    let totalScore = testScore + homeworkScore + attendanceScore
    let grade

    if (totalScore >= 90 && totalScore <= 100) {
        grade = "Отлично"
    } else if (totalScore >= 75 && totalScore <= 89) {
        grade = "Хорошо";
    } else if (totalScore >= 60 && totalScore <= 74) {
        grade = "Удовлетворительно"
    } else {
        grade = "Неудовлетворительно"
    }

    console.log("Общий балл: " + totalScore)
    console.log("Итоговая оценка: " + grade)
}



// ЗАДАЧА-3
var numbers = [5, 12, 8, 130, 44, 2, 9]

var numbersGreaterThan10 = []
var sum = 0
var max = numbers[0]
var min = numbers[0]
var countGreaterThan10 = 0


for (var i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i]

    if (numbers[i] > max) {
        max = numbers[i]
    }
    if (numbers[i] < min) {
        min = numbers[i]
    }
    if (numbers[i] > 10) {
        numbersGreaterThan10.push(numbers[i])
        countGreaterThan10 = countGreaterThan10 + 1
    }
}

console.log("Все числа больше 10: " + numbersGreaterThan10)
console.log("Сумма всех чисел массива: " + sum)
console.log("Максимальное число: " + max)
console.log("Минимальное число: " + min)
console.log("Количество чисел больше 10: " + countGreaterThan10)