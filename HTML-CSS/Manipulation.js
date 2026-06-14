const balloonTrack = document.getElementById('balloonTrack');
const showWishBtn = document.getElementById('showWishBtn');
const toggleMusicBtn = document.getElementById('toggleMusicBtn');
const specialText = document.getElementById('specialText');
const audio = document.getElementById('birthdayAudio');

const balloonColors = ['#ff5ee8', '#5c8aff', '#ffcf4b', '#7aff90', '#ff7d84', '#b856ff'];
const confettiColors = ['#e91e63', '#ffeb3b', '#673ab7', '#ff9800', '#4caf50', '#00bcd4'];

function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.setProperty('--balloon-color', color);
    balloon.style.left = `${Math.random() * 90}%`;
    balloon.style.setProperty('--float-duration', `${9 + Math.random() * 6}s`);
    balloon.style.animationDelay = `${-Math.random() * 6}s`;
    balloonTrack.appendChild(balloon);

    balloon.addEventListener('animationiteration', () => {
        balloon.style.left = `${Math.random() * 90}%`;
        balloon.style.setProperty('--float-duration', `${9 + Math.random() * 6}s`);
    });
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    confetti.style.width = `${6 + Math.random() * 10}px`;
    confetti.style.height = `${8 + Math.random() * 14}px`;
    confetti.style.animationDuration = `${2.5 + Math.random() * 2}s`;
    confetti.style.animationDelay = `${-Math.random() * 4}s`;
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    balloonTrack.appendChild(confetti);
}

function initDecorations() {
    for (let i = 0; i < 10; i += 1) {
        createBalloon();
    }
    for (let i = 0; i < 25; i += 1) {
        createConfetti();
    }
}

showWishBtn.addEventListener('click', () => {
    specialText.classList.toggle('visible');
    showWishBtn.textContent = specialText.classList.contains('visible') ? 'Hide Surprise' : 'Show Surprise';
});

toggleMusicBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        toggleMusicBtn.textContent = 'Pause Music';
    } else {
        audio.pause();
        toggleMusicBtn.textContent = 'Play Music';
    }
});

window.addEventListener('load', initDecorations);