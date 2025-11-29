// Завдання 4
// Вам необхідно провести сортування масиву з використанням Promise.
// Для цього створіть функцію sortArray(array), яка виконує сортування масиву:
// Якщо масив порожній, відхиліть Promise з повідомленням "Масив порожній".
// Якщо масив не порожній, виконайте Promise через 2 секунди, повертаючи відсортований масив.
// Додайте затримку сортування за допомогою setTimeout.

function sortArray(array) {
    return new Promise((resolve, reject) => {
        if (array.length === 0) {
            reject("Масив порожній");
            return;
        }
        setTimeout(() => {
            const sorted = array.sort(function (a, b) {
                return a - b;
            });
            resolve(sorted);
        }, 2000)

    });

}


sortArray([1, 2, 3, 4, 5, 6, 7, 86, 5, 4, 32, 425, 67, 31, 2, 1, 3]).then((result) => {
    console.log(result);
}).catch((error) =>{
    console.log(error);
});

sortArray([]).then((result) => {
        console.log(result);
}).catch((error) =>{
    console.log(error);
});
