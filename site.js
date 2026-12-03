const controls = document.querySelector('.queue-controls');
const previous = controls.querySelector('[data-queue-step="-1"]');
const next = controls.querySelector('[data-queue-step="1"]');
const tracks = [...document.querySelectorAll('[data-queue-row]')];
const announcement = document.querySelector('[data-queue-status]');
let current = 0;

function showTrack(index) {
  current = index;
  tracks.forEach((track, position) => {
    track.toggleAttribute('data-current', position === current);
    const status = track.querySelector('div span');
    if (position === current) status.textContent = 'Playing now';
    else if (position === current + 1) status.textContent = 'Up next';
    else status.textContent = position < current ? 'Played' : 'In queue';
  });
  previous.disabled = current === 0;
  next.disabled = current === tracks.length - 1;
  announcement.textContent = `Preview playing ${tracks[current].querySelector('strong').textContent}`;
}

previous.addEventListener('click', () => showTrack(current - 1));
next.addEventListener('click', () => showTrack(current + 1));
controls.hidden = false;
