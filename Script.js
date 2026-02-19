// let creates a variable whose value can be changed (reassigned later)
// let firstName ="Tinubu";
// let lastName ="Ahmed";
// console.log(firstName);

// const creates variable whose value is 'constant' and cannot be re-assigned 
// const school ='Gomycode'
// console.log(school)
// // ***

// let score =10;
// score=20;
// console.log(score)
// score=30;
// console.log(score)


// // ! CONST 
// const pi = 3.14;
// console.log(pi);


// ** initialization
//* let can be declared without an initial value it defaults to undefined.
// * const Must be initialized with a value immediately when declared.

// let playName;
// playName = 'mario ';

// playerName =' ayo';
// console.log(playerName);

// const maxLives;


// ! One of the Misconceptions of const is that developers thinks it makes a value immutable whereas what it dose is that, it only prevents re-assignment of the variable identifier.

// const user ={name: 'Imaann'};


// user.name = 'pawaa';
// console.log(user);

// in javascript , u can't really build logic until u understand the difference btw a simple number , a piece of text, and a list of items.

// ** primitive data Types : these are the basic building block, u need to know how they behave because they are "immutabile" (cannot be changed directly,only replaced).
/*(
*strings:Text data
*strings:integers and decimals
*strings:True or false
*undefined vs Null

*/
 
// ***strings
// in programming a string is just a fancy word for text, It is a sequence of characters (letters, numbers, symbols) strung together.
// ? How to create a string.
// There are three ways to define a string to javascript
// ? single & double Quotes (the basics) these works almost exactly the same,You just need to add the starting and ending quote.


// const firstName = 'ibraheem'; // single quotes ( Common Preferences)
// const lastName = "omikunle"; // Double quotes 

// ? backlists(The superpower ) introduced in modern javascript (ES6), backtick(') are special they allow you to do two powerful things .
/*
- multi-line strings: u can press enter without breaking the code.
-String interpolation: u can inject variables directly into the text using $().
*/

// const name = " Princess";
// const age = 25;

// // // old way (messy) 
// // // Concatenation
// const oldGreetings = "hello, my name is" + name + "and I am " + age  + ".";
// console.log(oldGreetings);

// // // the mordern way(clean)
// // const newGreeting = 'Hello, my name is ${name} and I am ${age}.'
// // console.log(newGreeting);





// // let text ='hello';
// // // console.log(text[0,1]);
// // text[0] = 'J'// invalid
// // text = 'jello';
// // console.log(text);








// **friday 23rd jan 2026
// ** Getting info from strings 
// Even though strings are just text ,javascript treats them like of character.
// Lemgth Find out how main charaters are in the string ( inclined space).

// const password ='12345';
// console.log(password.length);
// accessing character You can grab a specific letter using square brackets []. computer start counting at 0.
// const word ="pizza";
// console.log(word[0]);
// console.log(word[1]);

// Top Essential string Methods
// Javascript gives you built-in "tools" (method) to manipulate strings . since strings are immutable,these method alway return a new string.
// * toUppercase()

// let text1 = 'Hello world';
// console.log(text1.toUpperCase());


// let text2 = 'Javascript';
// console.log(text2.toLowerCase());


// // .includes()
// let text = "JavaScript is awesome";
// console.log(text.includes('Script'));
// console.log(text.includes('Java'));
// console.log(text.includes('python'));

// // case sensitive
// console.log(text.includes('javascript'));

// // with position parameter
// console.log(text.includes("is",11));


// // .replace()
// let replacer = 'i love apples';
// console.log(replacer.replace('apple','oranges'));

// // string .slice() Method.

// // .slice(startIndex, endIndex) - Extracts part of a string and returns it as a new string . Does NOT modify the original string.

// let me = 'my name is omikunle';
// console.log(me.slice(0,10));
// console.log(me.slice(0,10));
// console.log(me.slice(-7,-3));
// // Extracting file extension from filename.
// let filename = 'document.pdf';
// let extension =filename.slice( filename.lastIndexOf(".") + 1);
// console.log(extension);



// // Extracting fliename without extension
// let reportfie = 'quarterly_report.docx';
// let nameOnly = reportfile.slice(0,reportfile.lastIndexOf("."));
// console.log(baseName);


// // Extracting zip code from address 
// let address ='123 Main st,springfield, IL 62704';
// let zipCode = address.slice(address.lastIndexOf("") + 1)
// console.log(zipCode);//62704



// wednesday 
// ** JavaScript Arrays
// *What is an array?

// AN arrays is an ordered collection of item (elements). Each element has a numerical podition called an index (starting from 0).

// let fruits = ["apples", "banana","Orange"];
// console.log(friuts);


// // Accessing Elements 
// let friends = ["somadienna","Tohaa", "Emmaem", "Tinubu"];
// console.log(friends[0]);
// console.log(friends[2]);
// console.log(friends[friends.length - 1]);

// array length
// ** performance (Minor but Real)
// [] is slightly faster than because it doesn't involve 


// let a = [5];

// console.log(a.length);

// ! Using Constructor (Unsafe)
// let b = new Array(5); //if u pass onr another, it creates an empty array of that length, rather than array containing that number.
// console.log(b.length);
// let b = new Array('5'); //if u pass onr another, it creates an empty array of that length, rather than array containing that number.
// console.log(b.length);



// friends.pop();
// friends.push('Buhari')
// console.log(friends);
// console.log(friends[friends.length - 1]);

// adding/removing elements
// * push () -Adds to the end 
// friends.push('pawaa')

//*pop () -remove from the end 

//!unshift() - Adds to the beginning
// friends.unshift("Dayo");
// console.log(friends);


// ! shift() - removes from the beginning
// friends.shift();
// console.log(friends);1111111111



// let countries = ["Albania", "Austria", " belgium", "Croatia", "cyprus", " Denmark", "Norway", " Spain"," Luxembourg"];

// **Finding the Element
// indexOf() - Finds positions of element.
// console.log(countries.indexOf ("Austria"));
// let say we want to start from a particular index.
//console.log(countries.indexOf ("Austria",3));
// console.log(countries.length);

// lastIndexOf() - Finds last position
// console.log(countries.lastIndexOf(" Austria"));

// includes() - Checks if element exists
// console.log(countries.includes("Austria"));

// *** JavaScript objects thursday
// objects are collection of key-value pairs (properties and methods) that represent real-world entities.

// JavaScript Objects.
// In the real world. objects are things like a car, a person or bank account, In JavaScript, Objects are used to represent these real-world in your code. They allow u to group related data and functions together in a single container.

// * What is an Object?
// AN object is a collection of properties. A property is an association btw a key (or name ) and value .

/*
*Key: A string that acts like a label( e.g "color", brand").
*Value: any data type ( string, number , boolean, Array, or even another object).
------------------------------------------------------------------------------------------------------------------------------------------------
*/

 // const car = {
//     brand:" Toyota",
//     model: " corolla",
//     year:2022,
//     isElectric:false,
//     colors:["Red", "Blue"]
// }

// ** modifying objects
// objects are mutable,meaning you can change them even if they are declared with const.

// Adding a new property .
// car.price = 2500 
// console.log(car);
// console.log(car.brand);




// Updating an existing property
// car.year = 2023;
// console.log(car);

// // Deleting a property
// delete car.isElectric;


// Accessing object Properties
// there are two ways yo get data out of an object 

// *dot notation (.)
// console.log(car.colors);
// console.log(car.isElectric);

// // * Bracket Notation
// console.log(car['model']);

// *** when to use bracket Notation if the contains spaces character, or if the key is stored in a variable
// const employee = {
//     "first name":'John',
//     "last name":"doe",
//     "email-address": " john@gmail.com",
//     "phone#": "123-4566-7890",
// }
// console.log(employee["first name"]);

// * object Methods
// A method is empty a function that is stored inside an object. it represents an action the object can take .
// Inside a method, we often use the keyword "this"
// * "this" refers to current object( the specific object the code is inside of)

// const user ={
//     firstName: "Divine",
//     lastName: "me",

// sayHello: function (){
//     return "Hello, my name is" + this.firstName; 
// },
// // modern ES6 shorthand for writing methods

// getFulName(){
//     return this.firstName + " " + this.lastName;
// }
// }
// console.log(user.getFullName());



// *** Conditional, loops, and functions 
// *Conditionals
// Conditional allows your program to make decisions and execute different code based on conditions.
// Real-life examples: Age verification for movie tickets
// let age = 16;
// let ticketPrice;

// if(age < 3){
//     ticketPrice = 0
//     console.log("Child gets free admission");


//     // Allows u test multiple conditions sequentially.
// }else if(age>= 3 && age <=12){
//     ticketPrice = 8;
//     console.log("Child ticket: $8");

// }else if(age>= 13 && age <=64){
//     ticketPrice = 15;
//     console.log("Adult ticket: $15");

// }else{
//     ticketPrice = 10;
//     console.log("Senior ticket: $10");
// }
// console.log(`Total: $${ticketPrice}`);




// * 'switch' statement 
// Evaluate an expression and matches its value against 'case' clauses. it's is useful when u have many possible discrete values for a variable.

/* switch (expression){
case value1:
    code to run if expression === value1
    break;
    case value2:
        code to run if expression === value2
    break;
        }
 */ 




// ! friday 30th JAN

        // let day = 3;
        // // * compares single expressions against multiple values.
        // switch (day){
        //     case 1:
        //     console.log('Monday');
        //     break;
        //     case 2:
        //     console.log('Tuesday');
        //     break;
        //     case 3:
        //     console.log('Wednesday');
        //     break;
        //     default:
        //     console.log('Another Day');
        
        // }


        // ! NOTE:Always include break to prevent full-through (execution continuing into the next case).
        
        
        // * performance Considerations
       // switch is generally faster when there are many cases (3+)
    //    if-else checks conditions sequentially, while switch can use jump tables 
    // * Switch is generally faster when there are many cases 
    // * For few conditions (1-2), performance difference is negligible
    
    // ! NOTE : Always include 'break' to prevent fall-through (executions continuing into the next case).

    // ** Ternary Operator ( Conditional Operator) ? :
    // A concise alternatives to 'if...else' for assigning values or returning results based on a condition
    // let access = age >= 18 ? "Granted" : "Denied";
    // console.log(access);

    // the & Types of Loops in JavaScript
    /*
    * 1 for loop- when you know iterations
    * 2 while loop- when conditions unknown
    * 3 do....while loop- execute at least once
    * 4 for...in loop- iterate object properties
    * 5 for...of loop- iterate iterates (arrays, strings)
    * 6 forEach()- Array method
    * 7 .map()/filter()/reduce()  -Array functional
    */

    // Morning Alarms Snoozing 
    // for(let snoozeCount = 1; snoozeCount <= 5; snoozeCount++){
    //     console.log(`Snooze #${snoozeCount}: Just 5 more minutes...`); 
    // };

    // let friends = ["Sarah", "Mike","Alex","Jenny","Tom"];

    // for (let i=0; i<friends.length; i++){
    //     console.log(`sending invitation to ${friends[i]}...`);
    // };

    // // Calculating Your Shopping Bill

    // let prices = [15.99,23.50,8.75,42.00,12.30];
    // let Total = 0;

    // for(let i=0;i < prices.length; i++){
    //     Total+=prices[i];
    //     console.log(`Added $${prices[i]},running total: $${Total}`);
    // }

    // console.log(`Final b-ill: $${Total.toFixed(2)}`);




    //** wednesday 4 feb

    // ** While loop - "Keep going until something changes"
    // A while loop in JavaScript is a control flow statement that allows code to be executed repeatedly based on given boolean condition. 
    // Executes as long as the condition remains true.
    
    // let count = 0;
    // while(count < 3){
    //     console.log(`count is ${count}`);
    //     count ++ // Count is 0,1,2,
    
    // }

    // let battery = 20;
    // while (battery < 100){
    // console.log("Charging..." + battery + "%");
    // battery += 10;
    // *OR
   // battery  = battery + 10;
    // }  
    // *Do-while loop

    // The "do... while " loop is very similar to the while loop, with one major difference; it guarantees the code runs at least once.
    // Similar to while, but execute at least once before checking the condition. 

    // let balance =0;
    // do{
    //     console.log(`checking balance.....`);
    // } while(balance > 0);

    // let num = 0;

    // do{
    //     console.log(`Number is ${num}`);
    //     num++;
    // }while(num < 3);

    // for...in loop.
    // * The "for...in" loop is designed to iterate over the keys ( property names ) of an object.
    
    // Think of an object like a dictionary.
    // The keys are the words (e.g, Apple, Banana)
    // The values are definitions (e.g, " A red fruit", "A yellow fruit").

    // const dictionary = {
    //     apple: "A red or green fruit",
    //     banana: "A yellow curved fruit",
    //     cherry: "A small red fruit",
    // };

    // console.log(`=== Reading the dictionary`);
    // for(let word in dictionary){
    //     console.log(`Word: "${word}"`);
    //     console.log(`DEFINITION; ${dictionary[word]}`);
    //     console.log("---");
    // }

    // ** Functions
    // think of functions as recipes, tools or machines that perform specific tasks, You define them once and use them many times.


    // function greet(name){
    //     return `Hello, ${name}!`;
    // }
    // console.log(greet('Alice'));
    // console.log(greet('divine'));


    // * Hoisting
    // Javascript moves declarations to the top of their scope before running the code 
    // ! JavaScript hoist declaration, not value
    // tempo
    // console.log(age);
    // var age = 25;


    // let age;
    // console.log(age);

    // function expression
//     const sayHello = function(){
//         console.log("Hello");
//     }
//     sayHello ()

    // * arrow function
//     const say = () => {
//         console.log("Hii");
//     };
// ** Thursday 5th FEB
// ** JavaScript function, continuation .

// Function are the fundamental building block of javaScript. They allow you to bundle logic make your code reasonable, and organize complex operation into manageable pieces.

// Think of a function like a machine in a factory:
// Input: You give it raw materials (parameter/Arguments).
// processing: It performs a specific task (the function Body).
// Output : it spits out a finished   product (return value ).


// The anatomy of a function
// function makeCoffee(type){//" type" is a parameter 
//     return 'here is your ' + type;
    
// }

// let myCup = makeCoffee('Latte'); // "latte" is an argument 
// console.log(myCup);


/* 
*function: the keyboard used to define it
*makeCoffee: The name of the function (customable ).
*type (parameter): A placeholder variable for data you will pass in later
*latte (Argument): the actual data you pass when running the function.
*return: they keyword that stops the functions and sends a value back to where it was called.
*/

// * ( WAYS TO DEFINE FUNCTIONS )
// * Functions Declarations (The Traditional way)
// This is the standard way. A key feature of declaration is hoisting you can call the function before you define ot in the code.


// onlineManager('BigSam');

// function onlineManager(name){
//     console.log(` Hello, ${name}`);
// }


// Function Expression
// Here, you store functions inside of a variable. these are most hoisted, meaning you must define them before you call them.
// const add = function(a,b){
//     return a + b;
// };

// console.log(add(5,3));


// * Arrow Function
// introduced in 2015, this is a shorter syntax. it removes the function keywords and introduced the "fat arrow" => it is commonly used for short, one-line operations.
// ! Tradition
// const multiply =function (x,y){
//     return x * y
// };






// * Arrow Function
// const multiplyArrow = (x,y) => {
//     return x * y;
// };
// console.log(multiplyArrow (2,3));

// // even shorter (implicit Return)
// // if it's one line, you can remove {} and " return"
// const quickMultiple = (x,y) => x * y;


// console.log(quickMultiple(2,3));
// ! NOTE: Arrow function treat the 'this' keyword differently than regular functions (lexical scoping). They are often preferred for callbacks.

// *** [The "this" keyword difference: Regular Function vs Arrow functions ]
// regular functions and "this "
// regular functions and "this " context, determined by how they're called:

// const obj = {
//     name:'StreamingService',
//     user: ['Alice', 'Bob', 'charlie'],

// // Method using regular function
// getActiveUser: function(){
//     console.log(this.name);

//      this.user.forEach(user => {
//       console.log(`${user} is active on ${this.name}`);
//     });
//   }
// };

// obj.getActiveUser();





//* Friday 6th 2026
// function sendWelcomeEmail(user, discount){
//     const emailBody =`
//     Hi ${user},
    
//     welcome to our store
//     Because you joined today, here is a ${discount}% off coupon.
    
//     Total price: $${100-(100*(discount / 100))}
    
//     Best,
//     The Team.
    
//     `
//     return emailBody;
// };

// console.log(sendWelcomeEmail(onlineManager, 20));

// * Destructuring is a fancy word for unpacking, it allows you to pull values out of arrays or properties out fo objects and save them into distinct variables instantly.

// object Destructuring.
// const user = { id:1, username:"dev_guru", email:"guru@code.com"} 
// const id = user.id;
// const username = user.name;


// with Destructuring
//  const user = {id:23, username:'onlineManager', email:"manager@gmail.com"};



// //  * in-Depth Tip: You can even rename variables while destructing!
// const {username: myName} = user;
// console.log(myName);

// // Array Destructuring
// const colors = ['Red', 'Green','Blue','yellow', 'Vermilion', 'Mauve','Crimson','indigo','Teal'];
// const [primary, secondary, y, , , mauve] = colors;
// console.log(primary);
// console.log(secondary);
// console.log(mauve);

// Spread vs rest operator(...) => "Extends"














// const fruit = ['Apple','Banana'];
// const veggies = ['Carrot', 'Spinach'];

// const ShoppingList = [...fruit, ...veggies, "Milk"];
// console.log(ShoppingList);


// // * Rest Operator(...) in javaScript is a feature that allows u to gather ('collect ') multiple distinct element and condense them into a single array or object.

// function roadTrip(driver, navigator, ...passengers){
//     console.log(`Driver: ${driver}`);
//     console.log(`passengers: ${passengers}`);
// };

// roadTrip( 'Alice', 'Bob', 'Charlie', 'David', 'Eve')

// const textUser = {
//     id:1,
//     name: 'sam',
//     email: 'sam@mail.com',
//     password: ' superSecretPassword'
// };

// const {password, ...safeUser} =textUser;
// console.log(safeUser);




//**  wednesday 11th
// * Array methods: Map, filter, reduce
// These are the "holy trinity" of functional array manipulation. They do not mutate the original array; they return a new result.

// * .map()
// purpose: Transform every element in an array. Returns: a New array of the same length.
// Example: Convert price to a formatted string.

const prices = [10, 20, 30];
const formatted = prices.map(price => `$${price}.00`);
console.log(formatted);

// * filter()
// purpose: Select elements that meet a specific condition.Returns: A new arrays(can be smaller than the original )
// Example: Get only passing scores.
const scores = [45,80,92,30,66];
const passing = scores.filter(score => score >= 60);
console.log(passing); 


// .reduce()
// Purpose boils an array down to a single value (number, object, string, etc).Returns:a single value(accumulator.)
const numbers = [10, 20, 30, 40];
const total = numbers.reduce((accumulator, current)=> {
    return accumulator + current;
},0)//0 is the starting value for accumulator


console.log(total);

// * Template literals
// templates literals allows you to embed variables  directly into strings using backticks (') instead of quotes. They also support    multi-line strings without 

// Old way (Concatenation);
// const name = 'John';
// const greeting = 28;
// const greeting = 'Hello' + name + "!"

// Embedding variables
const greeting = "Hello, ${user}, You are ${age} years old.";


// ES6+ way (Template literals);
const user = 'Jane'
const age = 28; 

// multi-line strings(no need for \n)
const htmlSnippet = `
<div>
<h1>${user}</h1>
<p>Status</p>
</div>
`;
console.log(greeting);
console.log(htmlSnippet);

// * optional Chaining(? .)
//  This creates a safe way to access nested object properties. if a property doesn't exists 


const userProfile = {
    name: "sam",
    details: {
        // email: "sam@example.com"
    }
};

// Safe access to nested property using optional chaining
// ❌unsafe way (throw Error if details is missing)clg
// console.log(userProfile.details.address.city);

// optional chaining 
console.log(userProfile.details?.address?.city);



// * Nullish Coalescing (??)





// ** THURSDAY 12TH FEB 2026


// * Nullish Coalescing (??)


//  Nullish Coalescing (??) is a logic gate in javascript that provides  a fallback value only when the original value is 'nullish' (strictly or undefined). it is also a logical operator in JavaScript that returns the right hand operand when the left-hand operand when the left-hand operand is null or undefined, and otherwise returns the left-hand operand.  



let value1 =null ?? "Divine";
console.log(value1);
let value2 =undefined ?? "default";
console.log(value2);
let value3 =0 ?? "default";
console.log(value3);
let value4 ="" ?? "default";
console.log(value4);
let value5 =false ?? "default";
console.log(value5);


// Key distinction from OR (ll):
// The crucial diff is that ?? only consider null and undefined as "nullish"  while // treats all falsy (0,"",false,null , undefined, NaN) as triggering the fallback.

let count = 0;

console.log(count || 10); // 10
console.log(count ?? 10); // 0

// * DOM ->
// It is that bridge between your HTML CODE (the structure of the page ) and JavaScript (the logic ).Without the DOM. JavaScript would not be able to  see 'see', understand, or manipulate the HTML or manipulate the html elements on a webpage.  

// getElementById()

function updateUser(){
    const profile = document.getElementById('user-profile');
    profile.style.backgroundColor = "#cf2424";
    profile.querySelector('h2').textContent = "I'm number one"


};