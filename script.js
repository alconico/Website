const playButton = document.querySelector('#playButton');
const audioPlayer = document.querySelector('#audioPlayer');
const trackTime = document.querySelector('.track-time');
const trackTitle = document.querySelector('#trackTitle');
const trackArtist = document.querySelector('#trackArtist');
const prevTrack = document.querySelector('#prevTrack');
const nextTrack = document.querySelector('#nextTrack');

const tracks = [
  { title: 'Rain', artist: 'NIKKOU', type: 'Nuova uscita · 2026', src: 'assets/Rain-web.wav' },
  { title: 'Friday', artist: 'NIKKOU', type: 'Dal catalogo', src: 'assets/Friday-web.wav' },
  { title: 'Promettimi', artist: 'Simone · Ansiologia', type: 'Arrangiamenti, programmazione e basso', src: 'assets/Promettimi - Simone.mp3', start: 9 },
  { title: 'Resti in città', artist: 'Modna', type: 'Basso · Domenico Cesarano', src: 'assets/RESTI IN CITTA - MODNA ( OFFICIAL VIDEO ).mp3' },
  { title: 'Graffiti', artist: 'NeverLandAngels', type: 'Basso · Domenico Cesarano', src: 'assets/NeverLandAngels - Graffiti.mp3' },
];
let currentTrack = 0;

const loadTrack = (index, autoplay = false) => {
  if (!audioPlayer) return;
  currentTrack = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrack];
  audioPlayer.src = track.src;
  const startAt = () => { audioPlayer.currentTime = track.start || 0; };
  audioPlayer.addEventListener('loadedmetadata', startAt, { once: true });
  audioPlayer.load();
  if (trackTitle) trackTitle.textContent = track.title;
  if (trackArtist) trackArtist.textContent = track.artist;
  const type = document.querySelector('.track-type');
  if (type) type.textContent = track.type;
  if (trackTime) trackTime.textContent = '00:00 / 00:00';
  if (autoplay) {
    audioPlayer.play().catch(() => {});
  }
};

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return '00:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
};

if (playButton) {
  playButton.addEventListener('click', () => {
    const icon = playButton.querySelector('.play-icon');
    if (!audioPlayer) return;
    if (audioPlayer.paused) {
      if (audioPlayer.readyState === 0) audioPlayer.load();
      const activeTrack = tracks[currentTrack];
      if (audioPlayer.currentTime === 0 && activeTrack.start) {
        if (audioPlayer.readyState >= 1) audioPlayer.currentTime = activeTrack.start;
        else audioPlayer.addEventListener('loadedmetadata', () => { audioPlayer.currentTime = activeTrack.start; }, { once: true });
      }
      audioPlayer.play().catch(() => {
        playButton.classList.remove('is-playing');
        playButton.setAttribute('aria-label', 'Audio non disponibile');
      });
    } else {
      audioPlayer.pause();
    }
  });
}

if (prevTrack) prevTrack.addEventListener('click', () => loadTrack(currentTrack - 1, true));
if (nextTrack) nextTrack.addEventListener('click', () => loadTrack(currentTrack + 1, true));

if (audioPlayer && playButton) {
  audioPlayer.addEventListener('play', () => {
    playButton.classList.add('is-playing');
    playButton.querySelector('.play-icon').textContent = 'Ⅱ';
    playButton.setAttribute('aria-label', 'Metti in pausa');
  });
  audioPlayer.addEventListener('pause', () => {
    playButton.classList.remove('is-playing');
    playButton.querySelector('.play-icon').textContent = '▶';
    playButton.setAttribute('aria-label', 'Riproduci anteprima');
  });
  audioPlayer.addEventListener('timeupdate', () => {
    const offset = tracks[currentTrack].start || 0;
    if (trackTime) trackTime.textContent = `${formatTime(Math.max(0, audioPlayer.currentTime - offset))} / ${formatTime(Math.max(0, audioPlayer.duration - offset))}`;
  });
  audioPlayer.addEventListener('ended', () => {
    audioPlayer.currentTime = 0;
  });
  audioPlayer.addEventListener('error', () => {
    playButton.setAttribute('aria-label', 'Audio non disponibile');
  });
}

// Force interface arrows to use text presentation on browsers that render them as emoji.
const arrowTextNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let arrowNode;
while ((arrowNode = arrowTextNodes.nextNode())) {
  arrowNode.nodeValue = arrowNode.nodeValue
    .replaceAll('↗', '›')
    .replaceAll('↑', '⌃')
    .replaceAll('←', '‹')
    .replaceAll('→', '›')
    .replaceAll('↓', '⌄');
}

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  const mailto = link.href.replace(/^mailto:/, '');
  const [address, query = ''] = mailto.split('?');
  const params = new URLSearchParams(query);
  link.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('studiosonoro.wav@gmail.com')}&su=${encodeURIComponent(params.get('subject') || '')}&body=${encodeURIComponent(params.get('body') || '')}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});
const emailLink = document.querySelector('.email-link');
if (emailLink) emailLink.firstChild.nodeValue = 'studiosonoro.wav@gmail.com ';
