// for loops - takrorolash operatorlari

// while - davomida
let num = 10;
//true, true, true, true
while(num > 0){
    console.log(num); // 10,9,8,7,6,5,4,3,2,1
    //infinity loop
    num = num -1
}

// do while
do {
    console.log(num)
    num = num -1
} while (num > 0)

// for - array elementlari va index muhim bo'lganda ishalatiladi

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for(let i = 0; i < arr.length; i++) {
    console.log(arr[i]); //array elementlari
    console.log(i); //array elementlarning indexlari
}

// for of -index muhim bo'lmaganda ishlatiladi
for(element of arr) {
    console.log(key, 'for of')
} 
//Interatsiya(iteration) - array elementlarini for loop yordamida ishlatish
//Iterable - for loop bilan ishlatsa bo'ladigan ma'lumot

// for each -index muhim bo'lganda ishlatiladi
arr.forEach((el) => {
    console.log(el, 'for each')
})
 
// for in - objects  
