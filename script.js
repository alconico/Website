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
  { title: 'Promettimi', artist: 'Simone · Ansiologia', type: 'Dal catalogo', src: audioRoot + 'Promettimi - Simone.mp3', start: 9 },
  { title: 'Resti in città', artist: 'Modna', type: 'Dal catalogo', src: audioRoot + 'RESTI IN CITTA - MODNA ( OFFICIAL VIDEO ).mp3' },
  { title: 'Graffiti', artist: 'NeverLandAngels', type: 'Dal catalogo', src: audioRoot + 'NeverLandAngels - Graffiti.mp3' },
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
  if (type) type.textContent = document.documentElement.lang === 'en' ? (currentTrack === 0 ? 'New release · 2026' : 'From the catalogue') : track.type;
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

const datesList = document.querySelector('.dates-list');
const eventsLabel = document.querySelector('.live-section .section-label');
if (eventsLabel) eventsLabel.innerHTML = document.documentElement.lang === 'en' ? 'What’s on <span>03</span>' : 'Appuntamenti <span>03</span>';
if (datesList) {
  const isEnglish = document.documentElement.lang === 'en';
  const rows = datesList.querySelectorAll('.date-row');
  const firstRow = rows[0];
  const videoRow = rows[1];
  const videoUpdate = videoRow && videoRow.querySelector('strong');
  const videoUpdateLink = videoRow && videoRow.querySelector('a');
  if (firstRow && videoRow) datesList.insertBefore(videoRow, firstRow);
  videoUpdate.textContent = 'Simone — A pp me';
  videoUpdate.style.fontFamily = "'Literata', Georgia, serif";
  videoUpdate.style.fontWeight = '500';
  videoUpdateLink.textContent = isEnglish ? 'Watch the video ›' : 'Guarda il video ›';
  videoUpdateLink.href = 'https://www.youtube.com/watch?v=rXnpgvUSftA';
  videoUpdateLink.target = '_blank';
  videoUpdateLink.rel = 'noopener noreferrer';
  const videoDate = videoRow && videoRow.querySelector('.date');
  const videoArtist = videoRow && videoRow.querySelector('.place');
  if (videoDate) videoDate.textContent = '12.12.26';
  if (videoArtist) videoArtist.textContent = isEnglish ? 'ARTIST · Simone' : 'ARTISTA · Simone';
  const eventRow = datesList.querySelector('.date-row:nth-child(2)');
  if (eventRow) {
    const eventTitle = eventRow.querySelector('strong');
    const eventLink = eventRow.querySelector('a');
    if (eventTitle) {
      eventTitle.innerHTML = isEnglish ? 'Simone presents <em>Ansiologia</em>' : 'Simone presenta <em>Ansiologia</em>';
      eventTitle.style.fontWeight = '500';
    }
    if (eventLink) eventLink.textContent = isEnglish ? 'Info ›' : 'Info ↗';
  }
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
    '.section-intro .section-label': 'Lessons 02', '.section-intro h2': 'Learning to\nlisten.', '.section-intro>div:last-child>p': 'Sound, time, and finding your own way.', '.arrow-link': 'Let’s build your path together ›',
    '.lesson-card:nth-child(1) h3': 'Playing\nthe bass', '.lesson-card:nth-child(1) p': 'Technique, groove and repertoire.', '.lesson-card:nth-child(1) a': 'View the path ›',
    '.lesson-card:nth-child(2) h3': 'Composition,\narrangement\nand production', '.lesson-card:nth-child(2) p': 'From a first idea to a finished song.', '.lesson-card:nth-child(2) a': 'View the path ›',
    '.lesson-card:nth-child(3) h3': 'Musical\nmentoring', '.lesson-card:nth-child(3) p': 'A practical sounding board for your project: what it needs, how to organise it and where to begin.', '.lesson-card:nth-child(3) a': 'View the path ›',
    '.now-playing .section-label': 'From my studio', '.live-section .section-label': 'Live 03', '.live-heading h2': 'Beyond the\nstudio.', '.live-heading p': 'Concerts, open classes, presentations and other events.',
    '.producer-section .section-label': 'Producer 04', '.producer-grid h2': 'From an idea\nto a song.', '.producer-grid>div:first-child>p': 'I work on songs and projects through writing, arranging, production and live performance.',
    '.producer-services>div:nth-child(1) strong': 'Simone — Ansiologia', '.producer-services>div:nth-child(1) p': 'Arrangement, production and project direction.', '.producer-services>div:nth-child(2) strong': 'LoFi productions', '.producer-services>div:nth-child(2) p': 'Songs written and produced as NIKKOU.', '.producer-services>div:nth-child(3) strong': 'Eroshow', '.producer-services>div:nth-child(3) p': 'The Eros Ramazzotti tribute: arrangement, musical direction and coordination.',
    '.date-row:nth-child(1) strong': 'Simone presents Ansiologia', '.date-row:nth-child(1) .place': 'ARTIST · Simone', '.date-row:nth-child(1) a': 'Info ›', '.date-row:nth-child(2) strong': 'New dates coming soon', '.date-row:nth-child(2) a': 'Stay updated ›',
    '.press-section .section-label': 'Press archive 05', '.press-heading h2': 'Press\ncoverage.', '.press-heading p': 'A collection of articles about the projects and productions I’ve worked on.',
    '.press-item:nth-child(1) .press-source': 'Metal In Italy · Bassist and communications lead', '.press-item:nth-child(3) .press-source': 'SassiLive\nBass · Domenico Cesarano', '.press-item:nth-child(4) .press-source': 'Spettegolando\nPersonal project · NIKKOU', '.press-item:nth-child(5) .press-source': 'Spettegolando\nNew release · NIKKOU', '.press-item:nth-child(6) .press-source': 'Omnia Digitale\nBassist and arranger', '.press-item:nth-child(7) .press-source': 'Italia News Radio TV\nArrangement, programming and bass', '.press-item:nth-child(8) .press-source': 'Critica Classica\nTeacher and bassist', '.press-item:nth-child(2) .press-source': 'MusicInABox · Bassist and communications lead', '.press-item:nth-child(1) strong': 'The project joins Wanikiya Record/Promotion', '.press-item:nth-child(2) strong': 'The project and AnimaeOltre', '.press-item:nth-child(3) strong': 'Resti in città', '.press-item:nth-child(4) strong': 'The project and its soundscapes', '.press-item:nth-child(5) strong': 'Rain and the sonic world', '.press-item:nth-child(6) strong': 'Simone presents his first record', '.press-item:nth-child(7) strong': 'Promettimi, between pain and rebirth', '.press-item:nth-child(8) strong': 'Jazz Day at Scuola Marino Guarano',
    '.statement .section-label': 'My approach 06', '.statement-content>p:first-child': 'Technique is a\nmeans, not the goal.', '.statement-small': 'A process built around the musician, their needs and the music they love.',
    '.journal .section-label': 'Study notes 07', '.journal .arrow-link': 'Read the latest article ›', '.article-card[data-article=somewhere] .article-meta': 'Music education · 29.12.26', '.article-card[data-article=somewhere] .article-image span': 'Music education', '.article-card[data-article=somewhere] h3': 'Somewhere in My Memory: from the score to the stage.', '.article-card[data-article=somewhere] a': 'Read the article ›', '.article-card[data-article=welcome] .article-meta': 'Outside the frame · 08.12.26', '.article-card[data-article=welcome] .article-image span': 'Outside the frame', '.article-card[data-article=welcome] h3': 'Welcome to Studio Sonoro.', '.article-card[data-article=welcome] a': 'Read the article ›',
    '.newsletter .section-label': 'Newsletter 08', '.newsletter-copy h2': 'Letters from the\nstudio.', '.newsletter-copy p': 'Reflections, new releases, lessons and projects delivered to your inbox.',
    '.contact .section-label': 'Contact 09', '.contact h2': 'Have a musical idea?\nLet’s talk.', '.contact-details>p': 'Have a song in mind or a project you want to move forward? Get in touch.', '.socials a:nth-child(1)': 'Instagram', '.socials a:nth-child(2)': 'YouTube', '.socials a:nth-child(3)': 'Spotify', '.socials a:nth-child(4)': 'TikTok', '.socials a:nth-child(5)': 'Threads', '.site-footer span:nth-child(2)': 'Made with care, in Naples', '.lang-switch': 'IT'
  };
  Object.entries(translations).forEach(([selector, value]) => { const element = document.querySelector(selector); if (element) element.textContent = value; });
  const richTranslations = {
    '.section-intro h2': 'Learning to<br /><em>listen.</em>',
    '.producer-grid h2': 'From an idea<br /><em>to a song.</em>',
    '.date-row:nth-child(1) strong': 'Simone presents <em>Ansiologia</em>',
    '.press-heading h2': 'Press<br /><em>coverage.</em>',
    '.statement-content>p:first-child': 'Technique is a<br /><em>means, not the goal.</em>',
    '.newsletter-copy h2': 'Letters from the<br /><em>studio.</em>',
    '.contact h2': 'Have a musical idea?<br /><em>Let’s talk.</em>'
  };
  Object.entries(richTranslations).forEach(([selector, value]) => { const element = document.querySelector(selector); if (element) element.innerHTML = value; });
  document.querySelectorAll('.article-card[data-article=somewhere] a').forEach((link) => { link.href = '/en/somewhere-in-my-memory'; });
  // Resolve the latest article dynamically from the approved homepage card.
  const latestArticle = document.querySelector('.journal .arrow-link');
  if (latestArticle) {
    const href = latestArticle.getAttribute('href');
    if (/^[a-z0-9-]+$/.test(href)) {
      latestArticle.href = window.location.protocol === 'file:' ? (window.location.pathname.includes('/en/') ? href + '.html' : 'en/' + href + '.html') : '/en/' + href;
    }
  }
  document.querySelectorAll('.article-card[data-article=welcome] a').forEach((link) => { link.href = '/en/welcome-to-studio-sonoro'; });
}
const switcher = document.querySelector('.lang-switch');
if (switcher) {
  const local = window.location.protocol === 'file:';
  const inEnglishPath = window.location.pathname.includes('/en/');
  const english = document.documentElement.lang === 'en';
  switcher.href = english ? (local ? (inEnglishPath ? '../index.html' : 'index.html') : '/') : (local ? (inEnglishPath ? 'index.html' : 'en/index.html') : '/en/');
  switcher.textContent = english ? 'IT' : 'EN';
  switcher.setAttribute('aria-label', english ? 'Versione italiana' : 'English version');
}

const finalDatesList = document.querySelector('.dates-list');
const finalEventsLabel = document.querySelector('.live-section .section-label');
if (finalEventsLabel) finalEventsLabel.innerHTML = document.documentElement.lang === 'en' ? 'What’s on <span>03</span>' : 'Appuntamenti <span>03</span>';
if (finalDatesList) {
  const finalRows = finalDatesList.querySelectorAll('.date-row');
  const finalEventRow = finalRows[0];
  const finalVideoRow = finalRows[1];
  const finalEnglish = document.documentElement.lang === 'en';
  if (finalEventRow && finalVideoRow) {
    finalDatesList.insertBefore(finalVideoRow, finalEventRow);
    finalVideoRow.querySelector('strong').textContent = 'Simone — A pp me';
    finalVideoRow.querySelector('.date').textContent = '12.12.26';
    finalVideoRow.querySelector('.place').textContent = finalEnglish ? 'ARTIST · Simone' : 'ARTISTA · Simone';
    const videoLink = finalVideoRow.querySelector('a');
    videoLink.textContent = finalEnglish ? 'Watch the video ›' : 'Guarda il video ›';
    videoLink.href = 'https://www.youtube.com/watch?v=rXnpgvUSftA';
    videoLink.target = '_blank';
    videoLink.rel = 'noopener noreferrer';
    finalEventRow.querySelector('strong').innerHTML = finalEnglish ? 'Simone presents <em>Ansiologia</em>' : 'Simone presenta <em>Ansiologia</em>';
    finalEventRow.querySelector('a').textContent = finalEnglish ? 'Info ›' : 'Info ↗';
  }
}
