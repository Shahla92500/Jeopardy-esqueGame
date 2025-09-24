const data = [
    {
        question: "What is a variable in JavaScript?",
        answer: "A variable is a container for storing data values, declared using var, let, or const.",
        value:100
    },
    {
        question: "What does '===' mean in JavaScript?",
        answer: "'===' checks for both value and type equality between two values.",
        value:200
    },
    {
        question: "How do you define a function in JavaScript?",
        answer: "You can define a function using the function keyword, e.g., function myFunc() { }",
        value:300
    },
    {
        question: "What is the difference between let and var?",
        answer: "let is block-scoped, while var is function-scoped.",
        value:400
    },
    {
        question: "What is an array in JavaScript?",
        answer: "An array is a data structure that holds an ordered list of values.",
        value:500
    }
]
const board= document.getElementById('board');
const score = document.getElementById('score');
const resetBtn = document.getElementById('reset');
data.forEach(arrayObject => {
    const tile = document.createElement('div');
    console.log(tile);
    tile.className='tile';
    tile.innerHTML = `<div class='front'>${arrayObject.question} </div>
                      <div class='back hidden'>${arrayObject.answer}</div>
                      <div class='front'>${arrayObject.value}</div>      `                
                    //   <div class="controls">
                    //   <button class='correct>Yes</button>
                    //   <button class='incorrect>No</button>
                      
    tile.addEventListener('click', ()=>{
        const front = tile.querySelector('.front',back=tile.query)
        tile.querySelector('.front').classList.toggle('hidden')
        tile.querySelector('.back').classList.toggle('hidden')
    })

    board.appendChild(tile);
});

