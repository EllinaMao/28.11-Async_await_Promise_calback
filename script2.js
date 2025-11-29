
// Завдання 2
// Створіть функцію filterArray(array, callback), яка фільтрує масив на основі умов із callback:
// Функція має повертати новий масив, що містить тільки елементи, для яких callback повертає true.
// Створіть два
// callback
// isEven(number) — повертає true, якщо число парне.
// isShortWord(word) — повертає true, якщо довжина рядка менше або дорівнює 4.
// Використовуйте filterArray для фільтрації масиву чисел і рядків.
// Приклад використання:
// filterArray([1, 2, 3, 4, 5], isEven); // [2, 4]
// filterArray(["cat", "elephant", "dog", "bird"], isShortWord); // ["cat", "dog", "bird"]

function filterArray(array, callback)
{
    return array.filter(callback);
}

const isEven = (number) => number % 2 ===0;

const isShortWord = (word) => word.length <= 4;


console.log(filterArray([1, 2, 3, 4, 5], isEven)); // [2, 4]
console.log(filterArray(["cat", "elephant", "dog", "bird"], isShortWord)); // ["cat", "dog", "bird"]
