// * 19TH  WEDNESDAY FEB 2026. 
// the function compares two strings characters by character.
// "-" and "-" -> -

function neutralize(s1, s2) {
let result = ""

for(let i = 0; i < s1.length; i++){
  if(s1[i] === s2[i]){
    //result += s1[i];
    result = result + s1[i]
  }else{
    result += "0";
  }
}
  // Here be dragons!
  return result;
}

//* Test suit

const testCases =[
  {
    s1: "--++--",
    s2: "++--++",
    expected: "000000"
  },
  {
    s1: "-+-+-+",
    s2: "-+-+-+",
    expected: "-+-+-+"
  },
  {
    s1: "+-+-",
    s2: "+--+",
    expected: "+-00"
  },
]

testCases.forEach((test, index) => {
  const output = neutralize(test.s1, test.s2);
  const passed = output === test.expected;

  if(passed){
    console.log(`✔Test ${index + 1} passed!`);
  }else{
    console.log(`❌Test ${index + i} Failed`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Got: ${index + i} Failed`);
  }
})


// OOP
// ** shift paradigm
// Object-oriented programming (oop) in javaScript is a programming paradigm that organizes code objects rather that around functions and logics.it also  allows you to model real-world things (like a generic "Car" )and create specific instances of them (like a "red toyota Corolla").

// ! Think of a class as a blueprint or a template. it describe how something should be built but doesn't exist as a tangible thing yet.
// * Think of an object as an actual house built from that blueprint.you can build multiple house (objects) from the same blueprint(class).  

// ** in JavaScript, we use the "class" keyword (introduced in ES6) to define this structure.

class Car{
  constructor(brand, speed){
    this.brand = brand;
    this.speed = speed;

  }

  drive(){
    console.log(`${this.brand} is driving at ${this.speed} km/h`);
  }
}

const car = new Car ("Tesla", 120);
const car1 = new Car("Peugeot", 340)

car.drive();
car1.drive();

class Book {
constructor(title, author){
  this.title = title;
  this.author = author;
}
// * method define what the objects can do.
read(){
  console.log(`Reading "${this.title}" by ${this.author}.`);
}
}


const book = new Book("Harry Potter", "J.K.Rowling");
book.read();