// ใช้เเบบ COMMON JS Module
let {score, squareArea} = require('./My-Module01.js')
const dti02 = require('./My-Module02.js')
console.log(score)
score = 9000

console.log(`สี่เหลี่ยมกว้าง 100 ยาว 30 มีพื้นที่=${squareArea(100,30)}`)
console.log(`สี่เหลี่นมกว้าง 50 ยาว 60 มีพื้นที่=${squareArea(50,60)}`)

console.log(dti02.sauXX)