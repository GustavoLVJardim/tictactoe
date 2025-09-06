const startbutton = document.querySelector('.start-button');
startbutton.addEventListener('click', ()=>{
    Game.start();
});

const resetbutton = document.querySelector('.reset-button');
resetbutton.addEventListener('click', ()=> {
    alert('reset world');
    Game.reset();
});