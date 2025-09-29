let a = 10
let b = "Amol"
let c = true
let d = NaN
let e = undefined
let f = {names:"Rohan"}
let g = [1,2,3,4,"Vipanshi",null,false]

console.log(a)
a = null              // we can reassign with let
console.log(typeof a)  // null represents as object

console.log(b)
console.log(b[2]) // string stores value by index
b = false      // we can reassign with let
console.log(typeof b) // false is boolean type


console.log(c)
console.log(typeof c)

console.log(d)
console.log(typeof d) // NaN is number type

console.log(e)
console.log(typeof e) // type of undefined is undefined

console.log(f)
console.log(typeof f)  // object is js feature where we store many values in key value pair format

console.log(g) 
console.log(typeof g) // array is js feature where we can store multiple values
console.log(g[6]) // array stores values by index and start with 0

const pi= 3.14 // constant data type can not allow reassigning
console.log(typeof pi)
// pi = 3.24
// console.log(pi) //TypeError: Assignment to constant variable.


var flowers = "lotus" // var allows to reassign
flowers = "lily"
console.log(flowers)

// Arithmatic operation
let num1 = 10
let num2 = 20
console.log(num1 + num2) // 30
console.log(num1 - num2) // -10
console.log(num1 * num2) // 200
console.log(num1 / num2) // 0.5
console.log(num1 % num2) // 10

// number can be --> 0.1,-10,0.002,4

// variables
// variables are containers for storing data values, which can change
// variables types - var let const
// data types - 
// Number, String, Array, Object, NaN, null , undefined

let movie = "123";;
console.log(movie)
console.log(typeof movie)

var candrive = true
console.log(candrive)
console.log(typeof drive)

const pi1 = 3.14
pi1 = 2.14
console.log(pi1)



