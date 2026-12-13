const playButton = document.querySelector('#playButton');
const audioPlayer = document.querySelector('#audioPlayer');
const trackTime = document.querySelector('.track-time');
const trackTitle = document.querySelector('#trackTitle');
const trackArtist = document.querySelector('#trackArtist');
const prevTrack = document.querySelector('#prevTrack');
const nextTrack = document.querySelector('#nextTrack');

const audioRoot = window.location.protocol === 'file:' ? (window.location.pathname.includes('/en/') ? '../assets/audio/' : 'assets/audio/') : '/assets/audio/';
const tracks = [
  { title: 'Rain', artist: 'NIKKOU', type: 'Nuova uscita · 2026', src: audioRoot + 'Rain-web.wav' },
  { title: 'Friday', artist: 'NIKKOU', type: 'Dal catalogo', src: audioRoot + 'Friday-web.wav' },
  { title: 'Promettimi', artist: 'Simone · Ansiologia', type: 'Arrangiamenti, programmazione e basso', src: audioRoot + 'Promettimi - Simone.mp3', start: 9 },
  { title: 'Resti in città', artist: 'Modna', type: 'Basso · Domenico Cesarano', src: audioRoot + 'RESTI IN CITTA - MODNA ( OFFICIAL VIDEO ).mp3' },
  { title: 'Graffiti', artist: 'NeverLandAngels', type: 'Basso · Domenico Cesarano', src: audioRoot + 'NeverLandAngels - Graffiti.mp3' },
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

const language = new URLSearchParams(window.location.search).get('lang') || (window.location.pathname.includes('/en/') ? 'en' : null);
if (language === 'en') {
  document.documentElement.lang = 'en';
  const translations = {
    '.nav a:nth-child(1)': 'Lessons', '.nav a:nth-child(2)': 'Live', '.nav a:nth-child(3)': 'Producer', '.nav a:nth-child(4)': 'Blog',
    '.header-cta': 'Let’s talk ›', '.eyebrow': 'Musician · Teacher · Producer', '.hero-lede': 'I play bass, teach and work on musical projects. Between the classroom, studio and stage.',
    '.button-light': 'Discover the lessons ⌄', '.text-link': 'Listen to a preview ›', '.hero-scroll': 'scroll to explore',
    '.section-intro .section-label': 'Lessons 02', '.section-intro h2': 'Learning means\nlistening to yourself.', '.section-intro>div:last-child>p': 'We start from what you hear, play and imagine, giving shape to your music.', '.arrow-link': 'Let’s build your path together ›',
    '.lesson-card:nth-child(1) h3': 'Playing\nthe bass', '.lesson-card:nth-child(1) p': 'Technique, groove and awareness to find your own way of playing.', '.lesson-card:nth-child(1) a': 'View the path ›',
    '.lesson-card:nth-child(2) h3': 'Composition,\narrangement\nand production', '.lesson-card:nth-child(2) p': 'From idea to song: we develop form, harmony, sonic identity and production together.', '.lesson-card:nth-child(2) a': 'View the path ›',
    '.lesson-card:nth-child(3) h3': 'Musical\ndirection', '.lesson-card:nth-child(3) p': 'A practical exchange to develop, organise and take a project to the stage.', '.lesson-card:nth-child(3) a': 'View the path ›',
    '.now-playing .section-label': 'From my studio', '.live-section .section-label': 'Live 03', '.live-heading h2': 'Music\nhappens.', '.live-heading p': 'Events, meetings, teaching and live projects. Here you will find upcoming opportunities and dates to remember.',
    '.producer-section .section-label': 'Producer 04', '.producer-grid h2': 'Ideas taking\nshape.', '.producer-grid>div:first-child>p': 'From the first intuition to the song, from the project to the stage: I accompany artists and musicians as they build their music.',
    '.producer-services>div:nth-child(1) strong': 'Simone — Ansiologia', '.producer-services>div:nth-child(1) p': 'Chords, lyrics, arrangement, production and project direction.', '.producer-services>div:nth-child(2) strong': 'LoFi productions', '.producer-services>div:nth-child(2) p': 'Sonic research and the construction of songs and atmospheres.', '.producer-services>div:nth-child(3) strong': 'Eroshow', '.producer-services>div:nth-child(3) p': 'The Eros Ramazzotti tribute: arrangement, musical direction and coordination.',
    '.date-row:nth-child(1) strong': 'Ansiologia presentation', '.date-row:nth-child(1) .place': 'ARTIST · Simone', '.date-row:nth-child(1) a': 'Info ›', '.date-row:nth-child(2) strong': 'New dates coming soon', '.date-row:nth-child(2) a': 'Stay updated ›',
    '.press-section .section-label': 'Press archive 05', '.press-heading h2': 'Beyond my\nspace.', '.press-heading p': 'Articles and words born around the projects I have taken part in.',
    '.press-item:nth-child(1) strong': 'The project joins Wanikiya Record/Promotion', '.press-item:nth-child(2) strong': 'The project and AnimaeOltre', '.press-item:nth-child(3) strong': 'Resti in città', '.press-item:nth-child(4) strong': 'The project and its soundscapes', '.press-item:nth-child(5) strong': 'Rain and the sonic world', '.press-item:nth-child(6) strong': 'Simone presents his first record', '.press-item:nth-child(7) strong': 'Promettimi, between pain and rebirth', '.press-item:nth-child(8) strong': 'Jazz Day at Scuola Marino Guarano',
    '.statement .section-label': 'My approach 06', '.statement-content>p:first-child': 'Technique is a\nmeans, not the goal.', '.statement-small': 'Every path begins with a question and leads to a more intentional gesture. My role is to create the conditions for that gesture to emerge.',
    '.journal .section-label': 'Blog · Diary 07', '.journal .arrow-link': 'View the article ›', '.article-card:nth-child(1) .article-meta': 'Outside the frame · 08.12.26', '.article-card:nth-child(1) h3': 'Welcome to Studio Sonoro.', '.article-card:nth-child(1) a': 'Read the article ›',
    '.newsletter .section-label': 'Newsletter 08', '.newsletter-copy h2': 'Notes, music\nand updates.', '.newsletter-copy p': 'Reflections, new releases, lessons and projects delivered to your inbox.',
    '.contact .section-label': 'Contact 09', '.contact h2': 'Have a musical idea?\nLet’s talk.', '.contact-details>p': 'Whether it is a lesson, a song or a project to build, we can talk about it.', '.socials a:nth-child(1)': 'Instagram', '.socials a:nth-child(2)': 'YouTube', '.socials a:nth-child(3)': 'Spotify', '.socials a:nth-child(4)': 'TikTok', '.socials a:nth-child(5)': 'Threads', '.site-footer span:nth-child(2)': 'Made with care, in Naples', '.lang-switch': 'IT'
  };
  Object.entries(translations).forEach(([selector, value]) => { const element = document.querySelector(selector); if (element) element.textContent = value; });
  const richTranslations = {
    '.section-intro h2': 'Learning means<br /><em>listening to yourself.</em>',
    '.producer-grid h2': 'Ideas taking<br /><em>shape.</em>',
    '.press-heading h2': 'Beyond my<br /><em>space.</em>',
    '.statement-content>p:first-child': 'Technique is a<br /><em>means, not the goal.</em>',
    '.newsletter-copy h2': 'Notes, music<br /><em>and updates.</em>',
    '.contact h2': 'Have a musical idea?<br /><em>Let’s talk.</em>'
  };
  Object.entries(richTranslations).forEach(([selector, value]) => { const element = document.querySelector(selector); if (element) element.innerHTML = value; });
  document.querySelectorAll('.article-card a, .journal .arrow-link').forEach((link) => { link.href = window.location.pathname.includes('/en/') ? 'welcome-to-studio-sonoro.html?lang=en' : 'benvenuti-in-studio-sonoro.html?lang=en'; });
  const switcher = document.querySelector('.lang-switch');
  if (switcher) switcher.href = window.location.pathname.includes('/en/') ? '/?lang=it' : '?lang=en';
}
