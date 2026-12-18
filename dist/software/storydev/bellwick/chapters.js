for (const feature of document.querySelectorAll('.sd-film')) {
  const film = feature.querySelector('video');
  const chapters = feature.querySelector('[data-chapters]');
  for (const [time, label] of [[3.5,'Choose the clues'],[9.6,'Move the hotspot'],[18.4,'Connect the train'],[32.4,'Play the finished scene']]) {
    const button = document.createElement('button');
    button.type = 'button';
    const stamp = document.createElement('span');
    stamp.textContent = '0:' + String(Math.floor(time)).padStart(2,'0');
    button.append(stamp, label);
    button.addEventListener('click', () => {
      film.currentTime = time;
      film.play().catch(() => film.focus());
      film.scrollIntoView({block:'nearest'});
    });
    chapters.append(button);
  }
}
