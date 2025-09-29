// switch case

// one input  and multiple outcome --> switch case

// switch case without brea statement 

let city = 'Bhopal'

switch(city){
    case 'pune':
        console.log("MH") 
        case 'Bhopal':
        console.log("MP")
        case 'Jaipur':
        console.log("RJ")
        case 'Lucknow':
        console.log("UP")
        default:
            console.log("Incorrect city name..!")
}

// program 2
// switch case with break statement 

let city2 = " bhopale"
switch(city2){
    case 'Pune':
        console.log('MH')
        break
        case 'Jaipur':
        console.log('RJ')
        break
        case 'Bhopal':
        console.log('MP')
        break
        case 'kanpur':
        console.log('UP')
        break
        default:
            console.log("Incorrect city Name...!")
}

//program 3
// switch statement with multiple case

let city3 = "Nagpur"

switch(city3){
    case "pune":
    case "nagpur","mumbai":
        console.log("MH")
        break
      case "Bhopal":
    case "Indore":
        console.log("MP")
        break
      case "Kanpur":
    case "Lucknow":
        console.log("RJ")
        break
      case "Jaipur":
    case "Udaipur":
        console.log("RJ")
        break
    default:
        console.log("Incorrect City name...!")
}

// program 4
let x1 = 100
let x2 = 500
let x3 = 2000

if(x1 > x2 && x1 > x3){
    console.log("x1 is greater")
}
else if( x2 > x3 && x2 > x1){
    console.log('x2 is greater')
}
else{
    console.log('x3 is greater')
}

let flag = true

switch(flag){
    case x1 > x2 && x1>x3:
        console.log('x1 is greater')
        break
    case x2 > x3 && x2 > x1:
        console.log('x2 is greater') 
        break
    default:
        console.log('x3 is greater')
 }


 // Truthy and Falsy Value

 // 0 undefined null NaN ,"", 3>2

 if(0){
    console.log("Hello")
 }
 else{
    console.log('Bye')
 }
 if(undefined){
    console.log("Hello")
 }
 else{
    console.log("bye")
 }

 if(null){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }
  if(0){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }
  if(NaN){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }
  if(""){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }
  if(2>1){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }
  if(false){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }

 // true value --> 3>2 ,1==1,{},[],"AMOL"
  if("AMOL"){
    console.log("Hello")
 }
 else{
    console.log('bye')
 }