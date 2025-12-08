
// DOM Manipulation
// Event Handling

// Project: Master DOM Manipulation with projects

// project1: javascript quote generator
//     key concepts: Math object, eventListeners, innerText



    

    const div = document.querySelector('.card');

    console.log(div);

    const button = document.querySelector('.btn');
    console.log(button);

    button.addEventListener('click', function(){
        div.firstElementChild.innerText = 'Hello';
        div.lastElementChild.innerText = 'Albert';
        // document.querySelector('.card')
        // console.log(div.firstElementChild.innerText);
        // console.log(div.lastChild.innerText);
    });
