
// function natija(a){
// a()
// }

// function hisobla(){
//     console.log(11*6);
// }


// natija(hisobla)

// Array method  : forEach , map, filter, find, some, every, 

const narxlar = [12000, 4000, 25000,100000]; 
for (let i = 0; i < narxlar.length; i++) {
 console.log(`${narxlar[i]} so'm`);
} 

narxlar.forEach((son)=>{
    console.log(son + "so'm");
})

const chegirmaliNarx = narxlar.map((son)=>{
    return son-son*0.1
})

console.log(chegirmaliNarx);

const talabalar = [
 { ism: "Ali", ball: 85 },
 { ism: "Malika", ball: 92 },
 { ism: "Jasur", ball: 58 },
 { ism: "Dilnoza", ball: 74 }
]; 

let ismlar = talabalar.map((item)=>{
    return item.ism;
})

console.log(ismlar);

const sonlar = [5, 12, 8, 21, 3, 16];
console.log(sonlar.sort((a,b)=>b-a));


let juft= sonlar.filter((son)=>{
    return son%2===0
})
console.log(juft);





let yuqoriBall = talabalar.filter((item)=>{
    return item.ball>=80
})
console.log(yuqoriBall);



let birinchiJuft = sonlar.find((son)=>{
    return son%2===0
})
console.log(birinchiJuft);


let jami = sonlar.reduce((yigindi, son)=>yigindi+son, 0)
console.log(jami);


const savat = [
 { nomi: "Non", narx: 4000, soni: 2 },
 { nomi: "Sut", narx: 12000, soni: 1 },
 { nomi: "Tuxum", narx: 1500, soni: 10 }
]; 

let umumiyNarx= savat.reduce((yigindi,item)=>yigindi+item.narx*item.soni, 0)
console.log(umumiyNarx);

const ismlar2 = ["Malika", "Ali", "Jasur"]; 
console.log(ismlar2.sort());


