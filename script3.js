// Завдання 3
// Створіть три функції:
// washDishes() — повертає Promise, який виконується через 2 секунди з повідомленням "Посуд вимито".
// cleanRoom() — повертає Promise, який виконується через 4 секунди з повідомленням "Кімнату прибрано".
// makeDinner() — повертає Promise, який виконується через 7 секунд із повідомленням "Вечеря приготована".
// Використовуйте ланцюжок Promises для виконання завдань послідовно.

function washDishes(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve('Посуд вимито')
        },2000)
    });
}

function cleanRoom()
{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve('Кімнату прибрано')
        },4000)
    })
}

function makeDinner()
{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve('Вечеря приготована')
        }, 7000)
    })
}

washDishes().then((result)=> {
    console.log(result);
    return cleanRoom();
})
.then((result) => {
    console.log(result);
    return makeDinner();
})
.then((result)=>{
    console.log(result);
})
