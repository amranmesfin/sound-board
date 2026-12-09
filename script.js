const sounds = ['applause', 'boo', 'gasp', 'tada', 'victory', 'wrong'];

sounds.forEach((sound, index) => {
  const btn = document.createElement('button');
  btn.classList.add('btn');
  btn.innerText = `${index + 1}. ${sound}`;

  btn.addEventListener('click', () => {
    playSound(sound, btn);
  });

  document.getElementById('buttons').appendChild(btn);
});

function playSound(sound, btn) {
  stopSounds();
  const song = document.getElementById(sound);
  song.play();

  // Highlight the button until the sound ends
  btn.classList.add('playing');
  song.onended = () => btn.classList.remove('playing');
}

function stopSounds() {
  sounds.forEach((sound) => {
    const song = document.getElementById(sound);
    song.pause();
    song.currentTime = 0;
  });

  document.querySelectorAll('.btn').forEach((btn) => btn.classList.remove('playing'));
}

// Play sounds with the number keys 1-6
document.addEventListener('keydown', (e) => {
  const index = Number(e.key) - 1;
  if (index >= 0 && index < sounds.length) {
    const btn = document.querySelectorAll('.btn')[index];
    playSound(sounds[index], btn);
  }
});
