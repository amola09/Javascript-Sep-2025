
// conditional Statement
// one input and multiple outcome

// if(condition){
// statement
//}
// program 1

let a = 15
if(a > 10){
    console.log('hello')
}

// program 2

// numTicket > 0 && numTicket <=5  ---> 10 % discount
// numTicket > 5 && numTicket <=10 ---> 20 % discount
// numTicket > 10                 ---> 30 % discount


let numTicket = 15 
if(numTicket > 0 && numTicket <=5){
    console.log('10% discount')
}
if(numTicket > 5 && numTicket <=10){
    console.log('20% discount')
}
if(numTicket > 10){
    console.log('30% discount')
}


// program 3

let numTicket1 = -15 

if(numTicket1 > 0 && numTicket1 <=5){
    console.log("10 % discount")
}
else if(numTicket1 > 5 && numTicket1 <= 10){
    console.log("10 % discount")
}
else if(numTicket1 >10){
    console.log("30% discount")
}
else{
    console.log("Incorrect input")
}


//program 4

let marks = 93

if(marks > 90){
    console.log('Grade A')
}
if (marks >= 75){
    console.log('Grade B')
}
if(marks >=65){
    console.log('Grade C')
}
// will exit if first condition is true

let marks1 = 70

if(marks1 > 90){
    console.log('Grade A')
}
else if(marks1 > 70){
    console.log('Grade B')
}
else if(marks1 > 60){
    console.log('Grade C')
}
else{
    console.log('Please try Again')
}

// program 5 
let a1 = 10 
let b1 = 60

if(a1 > b1){
    console.log('a1 is greater')
}
if(b1 > a1){
    console.log('b1 is greater')
}