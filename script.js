'usse strict';
randNum=Math.trunc(Math.random()*20+1);
let highScore=0;
let score = 20;

function showCelebration(){
    const body = document.querySelector('body');
    for (let i=0; i<30; i++){
        const emoji = document.createElement('div');
        emoji.classList.add('emoji');
        emoji.textContent = '✨';
        emoji.style.left = `${Math.random()*98}vw`;
        emoji.style.top = `${Math.random()*95}vh`;
        emoji.style.fontSize = `${1+ Math.random() * 2}rem`;
        emoji.style.animationDuration = `${1.5 + Math.random()}s`;
        document.body.appendChild(emoji);
        setTimeout(() =>{
            emoji.style.display = 'none';
        }, 3000);
}
}
//-------------------------->>   again button
document.querySelector('#again').addEventListener('click', function(){
    randNum=Math.trunc(Math.random()*20+1);
    score = 20;
    document.querySelector('#num').textContent = '?';
    document.querySelector('#result').textContent = 'Start guessing...';
    document.querySelector('#score').textContent = 'Score: 20';
    document.querySelector('#highest').textContent = `High score: ${highScore}`;       // ----->style
    document.querySelector('body').style.backgroundColor = '#252525';
    document.querySelector('#num').style.width = '150px';
    document.querySelector('#num').style.left = '45%';
})
// -------------------------->> check button
document.querySelector('#check').addEventListener('click', function(){
    const number = Number(document.querySelector('#number').value);
    if (number<=0 && number>20){
        // window.alert('You must Guess a number between 1 and 20!');
    }
    else{
    document.querySelector('#num').textContent = number;
   
    if (score > 0){
        if (randNum === number){
            showCelebration();
            sound= new Audio('sounds/success.wav');
            sound.play();
            document.querySelector('#result').textContent = '🎉 Correct number!';
            document.querySelector('body').style.backgroundColor = '#60b347';        // ----->style
            document.querySelector('#num').style.width = '300px';
            document.querySelector('#num').style.left = '40%';
                if (score>highScore){
                    highScore = score;
                    document.querySelector('#highest').textContent = `High score: ${highScore}`;
                }
        }
        else{
            if (randNum < number){
                document.querySelector('#result').textContent = '📈 Too high!';
                    score--;
                    document.querySelector('#score').textContent = `Score: ${score}`;
            }
            else {
                document.querySelector('#result').textContent = '📉 Too low!';
                score--;
                document.querySelector('#score').textContent = `Score: ${score}`;
            }
            sound= new Audio('sounds/wrong.wav');
            sound.play();
        }
    }
    else{
        document.querySelector('#result').textContent = '😧 You lost!!'
        sound= new Audio('sounds/fail.wav');
        sound.play();
    }
}
})