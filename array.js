//push
let a =[10,20,30,40,50];
a.push(60);
console.log(a);

//pop - give any value to a, either, 10 or 50 or 60. it only removes last one
let b =[10,20,30,40,50];
b.pop(60);
console.log(b);

//shift
let c =[10,20,30,40,50];
c.shift();
console.log(c);

//unshift
let d =[10,20,30,40,50];
d.unshift(9);
console.log(d);

//splice
//variable name.splice(index,splice nmber, value){}

let days = ["sunday","monday","tuesday","thursday","friday","saturday"]
days.splice(3,1,"wednesday")
console.log(days);

let days = ["sunday","monday","tuesday","thursday","friday","saturday"]
days.splice(3,0,"wednesday")
console.log(days);

//sort

let ab = ["banana","apple"]
console.log(ab.sort());

//reverse
let num = "chandru"
console.log(num.split("").reverse().join(""));