let audio = new Audio('Maroon 5 - She Will Be Loved (Lyrics).mp3');
audio.loop = true;

// Play on first user interaction
document.addEventListener('click', () => {
  audio.play();
}, { once: true });

onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE YOU LOVE ❤️').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); 
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000); 
};