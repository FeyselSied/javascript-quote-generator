
// DOM Manipulation
// Event Handling

// Project: Master DOM Manipulation with projects

// project1: javascript quote generator
//     key concepts: Math object, eventListeners, innerText


    

        document.querySelector('.btn').addEventListener('click', function(e) {
            // console.log(e.target); // testing
            
            const button = e.target;


            const quotes = ['Hello', 'Hi', 'Keyfe Halek'];
            const quoters = ['Anwar', 'Hassen', 'Seid'];

            function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

            const card = button.parentElement;
            const randomInt = getRandomInt(0, 2);
            document.querySelector('.card__quote').innerText = quotes[randomInt];
            document.querySelector('.card__quoter').innerText = quoters[randomInt];


        });
