// Завдання 5
// Створіть функцію multiplyAsync(a, b), яка виконує множення двох чисел із затримкою у 2 секунди.
// Функція має повертати Promise, який завершує виконання з результатом множення.
// Якщо передано некоректні значення (наприклад, рядки), викиньте помилку "Некоректні значення".
// Напишіть асинхронну функцію main(), яка викликає multiplyAsync для чисел 6 і 9 і виводить результат.

function multiplyAsync(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof (a) !== 'number' || typeof (b) !== 'number') {
                reject("Некоректні значення");
                return;
            }
            const res = a * b;
            resolve(res);
        }, 2000)
    });
};

async function main() {
    
    try {

        let res = await multiplyAsync(6, 9);
        console.log(res);

        let res2 = await multiplyAsync('6', 9);

    }
    catch (error) {
        console.log(error);
    }

}

main();
