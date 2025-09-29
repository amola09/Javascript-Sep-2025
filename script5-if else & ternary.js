let a1 = 10 
let a2 = 5
let a3 = 3

if(a1 > a2 && a1 > a3){
    console.log('a1 is greater')
}
else if( a2 > a3 && a2 > a1){
    console.log('a2 is greater')
}
else{
    console.log('a3 is greater')
}


// program 2 

// ternary operator
// condition ? statement1 : statement2

let a11 = 20
let a22 = 50

a11 > a22 ? console.log('a11 is Greater') : console.log("a22 is Greater")

if( a11 > a22){
    console.log('a11 is greater')
}
else{
    console.log("a22 is greater")
}

// program 3
let age = 17
let q2 = age >=18 ?"can drive" : "can not drive"

// we have scenario 
// where we have vehicle is true and  age greater than eighteen true
// if both are true i can drive else i can not drive


let haveVehicle = true
let age1 = 17 
if(haveVehicle && age1 >=18){
    console.log('Can drive')
}
else{
    console.log('Can not drive')
}

// condition ? statement1 : statement2

let q3 = haveVehicle && age1 >=18 ? "can drive" : "can not drive"
console.log(q3)

// nested if else 

    let x1 = 100
    let x2 = 50
    let x3 = 200

    if(x1 > x2){
        if(x1 > x3){
            console.log("x1 is greater")
        }
        else{
            console.log("x2 is greater")
        }
    }
    else if(x2 > x3){
        console.log('x2 is greater')
    }
    else{
        console.log('x3 is greater')
    }







