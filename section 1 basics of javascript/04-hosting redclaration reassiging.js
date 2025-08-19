/**
 * Why use or Avoid var?
 * var is considered less safe than let or const due to its
 * function scope and re-declaration ablity.
 * 
 */
//redeclaration and Re-assigning
var data;//declaration
data="info1";//assigning
var data;//Redeclaration
data="info2";//reassigning
console.log(data);
let a;//declaration
// let a;//assigning
a=12;//assigning
a=98;//reassigning
console.log(a);
const PI=3.14;
//const PI=3.14;
//hoisting
console.log(name1);
var name1="kavya lakshmi";
//console.log(name1);

let name2="sweatha"
console.log(name2);

const PI1=3.14;

//Function scope and block Scope
/**
 * 
 * Function scope:
 * function function_name(){
 *     statement;
 * }
 * function_name();-->function call
 * 
 * Block Scope:
 * function funtion_name(){
 * if(condition){
 * statement;-->block scope
 * }
 * }
 * function_name();-->function call
 */

//Hoisting with Function
greet();
function greet(){
    console.log("Hello")
}
//hoisting with Function Expression
//say hello should come last because of refrence error
var sayHello=function(){
    console.log("Function Expression");
}
sayHello();
//real-time Example
function processData(){
    if(true){
        console.log(data);//undefined
        var data="Data Loaded";
        console.log(data);//Data Loaded
        
}
}
processData();

//Re-Declaration with function Scope
function test(){
    var data1=25;
    var data1=35;//Allowed
    console.log(data1);//35
}
test();
//Re-declaration in Different Scope
let num1=10;
{
    let num=20;
    console.log(num1);//20

}
console.log(num1);//10
//Reassigning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr);//[10,2,3]

//reassigning properties in const objects
const obj={name:"Adam",age:23};
obj.age=30;
console.log(obj);

//Reassigning in loops
let sum=0;
for(i=0;i<=5;i++){
    sum+=i;//reassign sum in each iteration

}
console.log(sum);


