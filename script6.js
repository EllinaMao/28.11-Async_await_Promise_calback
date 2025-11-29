// Завдання 6
// Створіть функцію sortArrayAsync(array), яка асинхронно сортує масив чисел:
// Використовуйте setTimeout всередині Promise для реалізації затримки у 2 секунди.
// Якщо масив порожній, викиньте помилку з повідомленням "Масив порожній".
// Якщо масив не порожній, поверніть відсортований масив.
// Напишіть функцію main(), яка викликає sortArrayAsync із масивом.

function sortArrayAsync(array) {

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

async function main() {
    
    try{

        const result =  await sortArrayAsync([1, 2, 3, 4, 5, 6, 7, 86, 5, 4, 32, 425, 67, 31, 2, 1, 3]);
        console.log (result);
        const willBeError = await sortArrayAsync([]);
        console.log (willBeError);//не дойдем
    
    }
    catch(error){
        console.log(error);
    }
}

main();