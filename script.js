score = 0;
cross = true;
document.onkeydown = function(e){
    console.log("Key code is: ",e.keyCode)   
    if (e.keyCode==38) {
        player = document.querySelector('.player');
        player.classList.add('animatePlayer');
        setTimeout(() => {
            player.classList.remove('animatePlayer')
        }, 700)
    }
    if (e.keyCode==39) {
        player = document.querySelector('.player');
        playerX = parseInt(window.getComputedStyle(player, null).getPropertyValue('left'));
        player.style.left = playerX + 110 + "px";
    }
    if (e.keyCode==37) {
        player = document.querySelector('.player');
        playerX = parseInt(window.getComputedStyle(player, null).getPropertyValue('left'));
        player.style.left = (playerX - 110) + "px";
    }
}

setInterval(() => {
    player = document.querySelector('.player');
    gameOver = document.querySelector('.gameOver');
    obstacle = document.querySelector('.obstacle');

    dx = parseInt(window.getComputedStyle(player, null).getPropertyValue('left'));
    dy = parseInt (window.getComputedStyle(player, null).getPropertyValue('top'));

    ox = parseInt (window.getComputedStyle(obstacle, null).getPropertyValue('left'));
    oy = parseInt (window.getComputedStyle(obstacle, null).getPropertyValue('top'));

    offsetX = Math.abs(dx-ox);
    offsetY = Math.abs(dy-oy);
    if(offsetX < 100 && offsetY < 52){
        gameOver.style.visibility = 'visible';
        obstacle.classList.remove('obstacleAni')
    }
    else if(offsetX < 145 && cross){
        score += 1;
        updateScore(score);
        cross = false;
        setTimeout(() => {
            cross = true;
        }, 1000);
        setTimeout(() => {
        aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
        newDur = aniDur - 0.1;
        obstacle.style.animationDuration = newDur + 's';
        }, 500);   
    }

},10);

function updateScore(score){
    scoreCont.innerHTML = "Your score: " + score;
}

