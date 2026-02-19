

const title = document.getElementById('main-title')
console.log(title);

// querySelector - flexible, uses CSS selector syntax
const firstButton = document.querySelector('button');
const demoCard = document.querySelector('#demo-card');
const description = document.querySelector('.description');

// Real example : Change title on click.
title.addEventListener('click', function(){
title.style.color = '#ffd700'
title.textContent = 'GoMyCode...'
})

// * get multiple Elements 
const cards = document.getElementsByClassName('card');
console.log(cards.length);

// 
const button = document.getElementsByTagName('button');
console.log(button.length);

const listItem = document.querySelectorAll
('#todo-list li');
console.log(listItem.length);

//** Real examples: highlight all todos on hover 

listItem.forEach((Item, index)=>{
    Item.addEventListener('mouseenter', function(){
        
        this.style.backgroundColor = '#e3f2fd';
        this.style.padding = '5px';
        this.style.borderRadius = '3px'
    });
    Item.addEventListener('mouseout', function(){
        this.style.backgroundColor = 'transparent';
        this.style.padding = '0';
    })
});

// * Manipulating Contact


// * FRIDAY 23TH FEB 2026

// TEXT CONTENT VS INNER HTML 
const cardTitle = document.querySelector('.card h2');
// console.log(cardTitle.textContent);
cardTitle.textContent = " 💯 New & improved!";
// console.log(cardTitle);
// the browser takes the string u provide, parses it as HTML, and replaces all existing children of that element with the the new DOM modes
// * Parsing & Replacement: You assign a string containing HTML Tags (<li>). The browser parses  this string, converts the tags into actual DOM elements (list Items), and wipes out whatever was previously inside todoList to replace it with these new items.


// const todoList = document.getElementById("todo-list");
// todoList.innerHTML = '<li> 🔰New Task 1</li> <li> 🔰New Task 2</li>';
//  Never use with user input ( security risk )

// Real Example 
function addTodoSafely(text){
    const todoList = document.getElementById('todo-list');
    const li = document.createElement('li');
    li.textContent = text;
    todoList.appendChild(li);
    li.addEventListener('mouseenter', function(){
        
        this.style.backgroundColor = '#e3f2fd';
        this.style.padding = '5px';
        this.style.borderRadius = '3px'
    });
    li.addEventListener('mouseout', function(){
        this.style.backgroundColor = 'transparent';
        this.style.padding = '0';
    })
}
addTodoSafely(' ☮ Walk the dog')
addTodoSafely(' ☯ Buy ice Cream')

// * Attributes
const input = document.getElementById('todo-input');
console.log(input);
// get attribute
console.log(input.getAttribute('placeholder'));

// set Attribute
input.setAttribute('placeholder', 'Enter your task...');

// Direct property access (easier for most cases)
input.placeholder = "Type here";
// input.value = "Default todo";

// *** creating and removing Elements
// * Creating and Adding elements   

// Create new elements 
function createTodoItem(text){
    // create element
    const li = document.createElement('li');
    const deleteBtn = document.createElement('button');
    const span = document.createElement('span');




// add content
span.textContent = text;
deleteBtn.textContent ='❌';
deleteBtn.classList.add('delete-btn');
deleteBtn.style.marginLeft ='10px';
deleteBtn.style.padding ='2px 8px';


//  add delete functionality
deleteBtn.onclick = function(){
    li.remove();
};


li.appendChild(span);
li.appendChild(deleteBtn);


return li;
}

// add to DOM

const addButton = document.getElementById('add-todo');
addButton.addEventListener('click', function(){
    const input = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    if(input.value.trim() !==''){
        const newTodo = createTodoItem(input.value);
        todoList.appendChild(newTodo);

        input.value = '';
    }
});