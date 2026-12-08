const lion = [-0.2, 0.7];
const monkey = [0.6, 0.7];

// // calculative ways
// const data = lion.map((item, index)=>{
//     return lion[index]*monkey[index];
// })

// let dotProductSum = 0;

// for(let i=0;i<data.length;i++){
//     dotProductSum += data[i];
// }

// console.log(dotProductSum)

// //short way using map and reduce

const shortData = monkey
  .map((item, index) => {
    return monkey[index] * lion[index];
  })
  .reduce((a, b) => a + b, 0);

console.log(shortData);
