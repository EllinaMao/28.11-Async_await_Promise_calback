// // Завдання 1
// // Створіть функцію processArray(array, callback), яка виконує операцію над кожним елементом масиву:
// // Функція повинна проходити по кожному елементу масиву і передавати його в callback.
// // Створіть два
// // callback
// // doubleElement(element) — повертає подвоєне значення елемента.
// // reverseElement(element) — повертає строкове значення елемента у зворотному порядку.
// // Передайте масив і обидва callback у processArray для перевірки.
// // Приклад використання:
// // processArray([1, 2, 3, 4, 5], doubleElement); // [2, 4, 6, 8, 10] 
// // processArray(["hello", "world"], reverseElement); // ["olleh", "dlrow"]

function processArray(array, callback) {
    return array.map(callback);
}

function doubleElement(element) {
    return element * 2;
}

/**
 * @param {string} element - element to reverce
 */
function reverseElement(element) {
    return element.split('').reverse().join('')
}

console.log(processArray([1,2,3,4,5,6,78,90], doubleElement));
console.log(processArray(["love",'world', 'sun'], reverseElement));