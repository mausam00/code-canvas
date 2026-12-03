const eras = [
  {
    id: 'egypt', name: 'Ancient Egypt', date: 'c. 2560 BCE', place: 'Giza', coordinates: '29°58′ N  ·  31°08′ E', year: '2560 BCE', cursor: '☥',
    eyebrow: 'A FIELD GUIDE TO ANCIENT EGYPT', title: ['The past is', 'still in motion.'], description: 'Follow the river. Find the stories hiding in the sand. Time is a place you can wander.',
    sceneLabel: 'ANCIENT EGYPT', sceneAlt: 'A glowing sun sets behind the pyramids of ancient Egypt',
    discoveries: [
      { title: 'The river moves the story', story: 'At dawn, a boat noses away from the riverbank. The Nile carries grain, stone, letters, and travelers through a long ribbon of green.', context: 'The river flowed north toward the Mediterranean, while prevailing winds helped boats sail south. Together, current and wind made travel possible in both directions.' },
      { title: 'Who built the pyramid?', story: 'For generations, the story was told as if a monument this large could only have been raised by slaves. Excavations near Giza revealed workers’ settlements, bakeries, and burials that point to organized labor communities.', context: 'Archaeology keeps changing the picture. Researchers continue to study how workers were recruited, housed, and supported.' },
      { title: 'A mountain with an address', story: 'The Great Pyramid was built for Khufu, a king of Egypt’s Fourth Dynasty. Its stone courses rise from the Giza plateau in a shape meant to endure.', context: 'Construction began around the 26th century BCE. It remained the tallest human-made structure in the world for thousands of years.' },
      { title: 'The bright outer skin', story: 'Imagine the pyramid at midday with its smooth, pale casing catching the sun. Most of that polished limestone is gone; the rougher core is what visitors see today.', context: 'Casing blocks transformed the surface into a precise, shining plane. A small number of casing stones remain at the pyramid’s base.' },
      { title: 'A calendar made of water', story: 'When the river rose, it left dark, fertile silt behind. Farmers read the seasons in water levels, fields, and the timing of planting.', context: 'Annual flooding shaped Egyptian agriculture, though the height and timing of floods varied from year to year.' },
      { title: 'Words built to last', story: 'A carver leans close to the stone. Signs become sounds, names, prayers, and records—messages meant to travel far beyond the person who made them.', context: 'Egyptian hieroglyphs were used alongside other scripts for different purposes. Reading them today depends on centuries of scholarship.' }
    ],
    question: 'Which route made long-distance travel and trade most practical?', answers: ['The Nile River', 'Desert paths', 'Open ocean'], correct: 0,
    explanation: 'The Nile was ancient Egypt’s great north–south highway. Boats carried people and goods along the river.',
    activity: { title: 'Read the sun’s shadow', prompt: 'Move the shadow until it reaches the hour mark, then lock your sundial.' },
    notesIntro: 'A place is more than a date. Look closer and the everyday details come into focus.',
    notes: [['A river road', 'The Nile connected communities from the delta to the south. Seasonal floods also renewed farmland.', '≈'], ['Stone & skill', 'Thousands of workers shaped and moved stone for royal monuments using careful planning.', '△'], ['A written world', 'Scribes used hieroglyphs for records, monuments, and sacred texts.', '𓂀'], ['Sun on the horizon', 'The pyramid once gleamed with a pale limestone casing in the Egyptian sun.', '☼']]
  },
  {
    id: 'edo', name: 'Edo Japan', date: '1787 CE', place: 'Edo', coordinates: '35°40′ N  ·  139°42′ E', year: '1787 CE', cursor: '筆',
    eyebrow: 'A FIELD GUIDE TO EDO JAPAN', title: ['A city made', 'of small wonders.'], description: 'Lantern light, a printmaker’s studio, and a city alive long after the sun goes down.',
    sceneLabel: 'EDO JAPAN', sceneAlt: 'A quiet Edo street beneath a glowing dusk sky and a tiered pagoda',
    discoveries: [
      { title: 'A city called Edo', story: 'A city sprawls around the shogun’s castle. Edo draws merchants, craftspeople, performers, and travelers from across Japan.', context: 'Edo became Tokyo in 1868, when the imperial capital moved there. The era’s streets and waterways still shape parts of the modern city.' },
      { title: 'A print takes many hands', story: 'An artist draws the design. A carver cuts it into wood. A printer presses paper against each block, carefully lining up color after color.', context: 'Ukiyo-e was a collaborative craft. That teamwork made vivid pictures available far beyond the studio.' },
      { title: 'Famous faces on paper', story: 'A kabuki actor’s pose appears on a print, ready to be admired, collected, or pinned up. Edo’s popular culture had its own stars and fan favorites.', context: 'Ukiyo-e depicted actors, courtesans, landscapes, and scenes from daily life.' },
      { title: 'The long road west', story: 'Travelers set out from Nihonbashi and follow the Tōkaidō toward Kyoto. Post towns offer food, lodging, news, and a place to rest.', context: 'The Tōkaidō was one of the main routes linking Edo and Kyoto. Journeys were regulated and could take many days.' },
      { title: 'A city that could burn', story: 'Most homes and shops are built from wood and paper. A single fire can race through a neighborhood, so buckets, watch posts, and firebreaks matter.', context: 'Large fires were a recurring danger in Edo. The city developed firefighting groups and wide open spaces to slow their spread.' },
      { title: 'Lantern hour', story: 'When the light fades, paper lanterns bloom outside a shop. A cook tends the stove; somewhere nearby, a storyteller draws a crowd.', context: 'The Edo period’s urban culture included theaters, food stalls, publishing, and lively night streets.' }
    ],
    question: 'How could a printmaker create the same image many times?', answers: ['Carved woodblocks', 'A camera obscura', 'A copying machine'], correct: 0,
    explanation: 'Ukiyo-e artists carved a design into woodblocks. Printers layered colored impressions to make each print.',
    activity: { title: 'Build a woodblock print', prompt: 'Press each color block in order. Registration matters: the layers must meet cleanly.' },
    notesIntro: 'Step into Edo, a city of workshops, waterways, stories, and lively street scenes.',
    notes: [['The floating world', 'Ukiyo-e artists captured actors, landscapes, and everyday life in richly colored prints.', '刷'], ['A city of bridges', 'Rivers and canals shaped the city. Bridges linked busy neighborhoods and markets.', '⌁'], ['On the road', 'The Tōkaidō connected Edo and Kyoto, passing through post towns along the way.', '→'], ['After dark', 'Paper lanterns brought warm pools of light to streets, shops, and doorways.', '灯']]
  },
  {
    id: 'moon', name: 'Moon landing', date: '1969 CE', place: 'Sea of Tranquility', coordinates: '00°41′ N  ·  23°26′ E', year: '1969 CE', cursor: '◉',
    eyebrow: 'A FIELD GUIDE TO THE MOON · 1969', title: ['One small step', 'into the unknown.'], description: 'A radio crackles. Earth hangs in the dark. You are standing where no human has stood before.',
    sceneLabel: 'THE MOON', sceneAlt: 'A lunar module rests on the Moon beneath the small blue Earth',
    discoveries: [
      { title: 'A signal from a new world', story: 'A voice comes through a crackle of radio static: the Eagle has landed. In Mission Control, the room exhales all at once.', context: 'Apollo 11 touched down in the Sea of Tranquility on July 20, 1969, carrying Neil Armstrong and Buzz Aldrin.' },
      { title: 'Two ships, one mission', story: 'Eagle separates from Columbia. Armstrong and Aldrin head for the surface while Michael Collins circles above, keeping the path home.', context: 'The Command Module Columbia remained in lunar orbit while the Lunar Module Eagle landed.' },
      { title: 'Boots in the dust', story: 'The first footprints press into a fine, powdery surface. The Moon has no wind or rain to smooth them away.', context: 'Apollo 11’s moonwalk lasted about two and a half hours. The crew collected samples and set up experiments.' },
      { title: 'A quiet place to work', story: 'Every move takes planning in a bulky suit. The astronauts photograph the site, gather lunar material, and deploy scientific equipment.', context: 'The crew spent about 21.5 hours on the lunar surface before lifting off in Eagle’s ascent stage.' },
      { title: 'A world watched together', story: 'On Earth, people crowd around televisions and radios. A distant image connects millions of living rooms to a small patch of lunar ground.', context: 'The landing was broadcast internationally, though the original television signal was low-resolution by modern standards.' },
      { title: 'The way back', story: 'Eagle rises from the surface to meet Columbia. Three crewmates reunite, carrying rock samples and a new view of home.', context: 'Armstrong, Aldrin, and Collins returned safely to Earth on July 24, 1969.' }
    ],
    question: 'What was the name of Apollo 11’s lunar module?', answers: ['Eagle', 'Orion', 'Gemini'], correct: 0,
    explanation: 'Eagle was the lunar module that carried Neil Armstrong and Buzz Aldrin to the Moon’s surface.',
    activity: { title: 'Tune the signal home', prompt: 'Turn the dial through the static and find the narrow band where Mission Control comes through.' },
    notesIntro: 'Two people, one quiet surface, and a fragile blue world hanging in the distance.',
    notes: [['A landing site', 'Apollo 11 touched down in the Sea of Tranquility, a broad plain on the near side of the Moon.', '◌'], ['A small world', 'Earth rises above the lunar horizon, its familiar blues and whites bright against the black sky.', '◉'], ['Bootprints', 'With almost no atmosphere or wind, the Moon has no weather to quickly erase a footprint.', '⌁'], ['The way home', 'The astronauts returned to the command module Columbia, piloted in lunar orbit by Michael Collins.', '↗']]
  },
  {
    id: 'future', name: 'New Kyoto', date: '3026 CE · imagined', place: 'New Kyoto', coordinates: '35°40′ N  ·  139°42′ E', year: '3026 CE', cursor: '⌘',
    eyebrow: 'A FIELD GUIDE TO AN IMAGINED FUTURE', title: ['Tomorrow is', 'a place, too.'], description: 'A thousand years from now, old streets still remember the rain. The skyline has learned to glow.',
    sceneLabel: 'NEW KYOTO · IMAGINED', sceneAlt: 'A neon future city inspired by Kyoto, glowing beneath a violet sky',
    discoveries: [
      { title: 'A city imagined', story: 'It is 3026. Kyoto’s old street lines still bend beneath towers of glass and gardens. This is one possible tomorrow, made up for the journey.', context: 'New Kyoto is speculative fiction, not a forecast. The city borrows the real Kyoto’s history while inventing a future to explore.' },
      { title: 'The roof remembers rain', story: 'Mina finds a line of water marks painted beside the garden stairs. Each one records a monsoon, a dry season, and the year the city learned to save every drop.', context: 'Rain capture and green roofs are real design ideas. Their role in this story is imagined.' },
      { title: 'Power shared at night', story: 'The sun has set, but the neighborhood is still bright. The garden, train, and reading room share energy stored during the day.', context: 'Solar power paired with storage is a real area of engineering. This particular city grid is fictional.' },
      { title: 'An old map, a new route', story: 'A century-old street curves around a tower. Instead of erasing it, the builders left the path open for walkers and small delivery carts.', context: 'Cities layer new infrastructure over older places. New Kyoto imagines that continuity a thousand years from now.' },
      { title: 'A language made of light', story: 'The signs dim when the street is quiet and brighten when someone needs directions. A soft ribbon of color leads Mina home.', context: 'The glowing wayfinding system is invented for this story. What should a city make easier to find?' },
      { title: 'The last note in the archive', story: 'Mina leaves a message in the public garden: “The future is what we keep for one another.” A thousand years later, someone finds it.', context: 'This is the closing beat of an imagined story. Add your own ending: what would you leave for people in the far future?' }
    ],
    question: 'A city stores extra sunshine for later. Which idea sounds most useful?', answers: ['Thermal storage', 'Bottle the daylight', 'Save it in a shadow'], correct: 0,
    explanation: 'Thermal storage is a real idea: extra energy can warm materials and be used later as heat. This city is imagined, but the challenge is real.',
    activity: { title: 'Wake up the city grid', prompt: 'Route stored sunlight to the roof garden, tram, and reading room. Tap all three to bring the district back to life.' },
    notesIntro: 'What parts of today would survive a thousand years? Here, the future is a question to play with.',
    notes: [['Old & new', 'A thousand-year-old street plan winds between new, glowing towers. The city keeps changing around it.', '⌘'], ['Living rooftops', 'In this imagined future, shared gardens gather rain and grow food above the streets.', '❋'], ['Borrowed sunlight', 'Solar glass turns building surfaces into energy collectors. Extra power is stored for later.', '☼'], ['A quiet signal', 'At night, soft colors guide people home without bright signs or loud announcements.', '✳']]
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const body = document.body;
const scene = $('#scene');
const cursor = $('.custom-cursor');
const cursorMark = $('#cursor-mark');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeIndex = -1;
let score = Number(localStorage.getItem('timeshift-discoveries') || 0);
let currentStoryIndex = 0;
let completedActivities = new Set();
let completedQuestions = new Set();
try {
  completedActivities = new Set(JSON.parse(localStorage.getItem('timeshift-activities') || '[]'));
  completedQuestions = new Set(JSON.parse(localStorage.getItem('timeshift-questions') || '[]'));
} catch { /* An unreadable local progress record starts a fresh session. */ }
let soundOn = false;
let audioContext;
let pointerFrame = 0;
let pointerTarget = { x: innerWidth / 2, y: innerHeight / 2 };
let pointerPosition = { ...pointerTarget };
let canvasFrame = 0;
let stars = [];

function playTone(frequency = 520, length = 0.09) {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = activeIndex === 3 ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    gain.gain.setValueAtTime(0.035, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + length);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + length);
  } catch { /* Audio is an optional enhancement. */ }
}

function renderNotes(era) {
  $('#notes-intro').textContent = era.notesIntro;
  $('#notes-index').textContent = String(activeIndex + 1).padStart(2, '0');
  const grid = $('#notes-grid');
  grid.replaceChildren(...era.notes.map(([title, text, icon], index) => {
    const article = document.createElement('article');
    article.className = 'note-card';
    const number = document.createElement('span');
    number.className = 'note-number';
    number.textContent = `NOTE 0${index + 1}`;
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    const mark = document.createElement('span');
    mark.className = 'note-icon';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = icon;
    article.append(number, heading, paragraph, mark);
    return article;
  }));
}

function renderMission(era) {
  $('#mission-era').textContent = `MISSION ${String(activeIndex + 1).padStart(2, '0')} · ${era.name.toUpperCase()}`;
  $('#stamp-index').textContent = String(activeIndex + 1).padStart(2, '0');
  $('#mission-number').textContent = String(activeIndex + 1).padStart(2, '0');
  $('#question').textContent = era.question;
  $('#answer-feedback').textContent = '';
  const list = $('#answers');
  list.replaceChildren(...era.answers.map((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.textContent = answer;
    button.addEventListener('click', () => answerMission(index, button));
    return button;
  }));
  renderActivity(era);
}

function answerMission(answerIndex, chosenButton) {
  const era = eras[activeIndex];
  const buttons = $$('.answer-button');
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === era.correct) button.classList.add('is-correct');
  });
  const feedback = $('#answer-feedback');
  if (answerIndex === era.correct) {
    if (!completedQuestions.has(era.id)) {
      completedQuestions.add(era.id);
      localStorage.setItem('timeshift-questions', JSON.stringify([...completedQuestions]));
      score += 1;
      localStorage.setItem('timeshift-discoveries', String(score));
      $('#score').textContent = score;
    }
    feedback.textContent = era.explanation;
    playTone(680, 0.16);
  } else {
    chosenButton.classList.add('is-wrong');
    feedback.textContent = era.explanation;
    playTone(250, 0.12);
  }
}

function finishActivity(era, message) {
  $('#activity-feedback').textContent = message;
  $('#activity-widget').classList.add('activity-is-complete');
  if (!completedActivities.has(era.id)) {
    completedActivities.add(era.id);
    localStorage.setItem('timeshift-activities', JSON.stringify([...completedActivities]));
    score += 1;
    localStorage.setItem('timeshift-discoveries', String(score));
    $('#score').textContent = String(score);
  }
  playTone(740, 0.18);
}

function renderActivity(era) {
  const widget = $('#activity-widget');
  const prompt = era.activity;
  $('#activity-label').textContent = `HANDS-ON · ${era.name.toUpperCase()}`;
  $('#activity-title').textContent = prompt.title;
  $('#activity-prompt').textContent = prompt.prompt;
  $('#activity-step').textContent = `INTERACTIVE 0${activeIndex + 1} / 04`;
  $('#activity-feedback').textContent = completedActivities.has(era.id) ? 'This activity is already in your field log. You can play it again.' : '';
  widget.classList.remove('activity-is-complete');

  if (era.id === 'egypt') {
    widget.innerHTML = `<div class="dial-play"><div class="sundial-face" aria-label="Sundial with hour marks"><span class="dial-mark mark-noon">NOON</span><span class="dial-mark mark-dawn">DAWN</span><span class="dial-mark mark-dusk">DUSK</span><span class="shadow-hand" id="shadow-hand"></span><span class="dial-pin"></span></div><div class="activity-controls"><label for="sun-slider">Rotate the shadow <output id="sun-value">0°</output></label><input id="sun-slider" type="range" min="0" max="100" value="0" aria-describedby="activity-feedback"><button class="activity-button" type="button" id="sun-check">Lock the hour ↗</button></div></div>`;
    const slider = $('#sun-slider');
    const updateShadow = () => {
      $('#shadow-hand').style.transform = `rotate(${Number(slider.value) * 3.6}deg)`;
      $('#sun-value').value = `${slider.value}°`;
      $('#sun-value').textContent = `${slider.value}°`;
    };
    slider.addEventListener('input', updateShadow);
    $('#sun-check').addEventListener('click', () => {
      const difference = Math.abs(Number(slider.value) - 68);
      if (difference <= 5) finishActivity(era, 'The shadow lands on the mark. Sundials use the changing position of the Sun to help track time.');
      else $('#activity-feedback').textContent = Number(slider.value) < 63 ? 'The shadow has not traveled far enough yet. Keep following the Sun.' : 'You moved past the mark. Ease the shadow back a little.';
    });
  }

  if (era.id === 'edo') {
    widget.innerHTML = `<div class="printmaking-play"><div class="print-sheet" id="print-sheet"><span class="print-mountain">山</span><span class="print-wave">〰</span><span class="print-sun">●</span><span class="print-caption">FUJI · 1787</span></div><div class="print-controls"><span class="activity-control-label">PRESS THE BLOCKS IN ORDER</span><div class="print-layers"><button type="button" class="layer-button" data-layer="key">01 · Key lines</button><button type="button" class="layer-button" data-layer="indigo">02 · Indigo</button><button type="button" class="layer-button" data-layer="vermilion">03 · Vermilion</button></div><span class="print-status" id="print-status">Three impressions are waiting.</span></div></div>`;
    const order = ['key', 'indigo', 'vermilion'];
    let layerIndex = 0;
    $$('.layer-button').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.layer === order[layerIndex]) {
        button.classList.add('is-pressed');
        $('#print-sheet').classList.add(`has-${button.dataset.layer}`);
        layerIndex += 1;
        $('#print-status').textContent = layerIndex === order.length ? 'The colors meet. Your print is complete.' : `${layerIndex} of 3 blocks pressed. Keep the paper registered.`;
        if (layerIndex === order.length) finishActivity(era, 'A print is made one impression at a time. Careful registration keeps each color in place.');
      } else {
        layerIndex = 0;
        $$('.layer-button').forEach(layer => layer.classList.remove('is-pressed'));
        $('#print-sheet').className = 'print-sheet';
        $('#print-status').textContent = 'The layers slipped out of register. Start again with the key lines.';
      }
    }));
  }

  if (era.id === 'moon') {
    widget.innerHTML = `<div class="signal-play"><div class="signal-screen"><span class="signal-label">RECEIVING · DEEP SPACE</span><div class="signal-meter"><span id="signal-fill"></span><i></i></div><strong id="signal-state">STATIC</strong></div><div class="activity-controls"><label for="signal-slider">Tune the dial <output id="signal-value">0</output></label><input id="signal-slider" type="range" min="0" max="100" value="0" aria-describedby="activity-feedback"><button class="activity-button" type="button" id="signal-check">Listen in ↗</button></div></div>`;
    const slider = $('#signal-slider');
    const updateSignal = () => {
      const clarity = Math.max(4, 100 - Math.abs(Number(slider.value) - 72) * 2.3);
      $('#signal-fill').style.width = `${clarity}%`;
      $('#signal-value').value = slider.value;
      $('#signal-value').textContent = slider.value;
      $('#signal-state').textContent = clarity > 84 ? 'VOICE DETECTED' : clarity > 55 ? 'SIGNAL RISING' : 'STATIC';
    };
    slider.addEventListener('input', updateSignal);
    $('#signal-check').addEventListener('click', () => {
      if (Math.abs(Number(slider.value) - 72) <= 5) finishActivity(era, 'You found the signal. Apollo’s astronauts and flight controllers relied on radio links to work across the distance.');
      else $('#activity-feedback').textContent = 'There’s a voice under the static. Nudge the dial until the signal clears.';
    });
  }

  if (era.id === 'future') {
    widget.innerHTML = `<div class="grid-play"><div class="city-grid" role="group" aria-label="Choose city systems to power"><button type="button" class="grid-node" data-node="garden" aria-pressed="false"><span>✿</span>ROOF GARDEN</button><button type="button" class="grid-node" data-node="tram" aria-pressed="false"><span>↗</span>TRAM LINE</button><button type="button" class="grid-node" data-node="library" aria-pressed="false"><span>▤</span>READING ROOM</button><button type="button" class="grid-node" data-node="tower" aria-pressed="false"><span>⌁</span>GLASS TOWER</button></div><div class="grid-status"><span class="activity-control-label">STORED SUNLIGHT</span><div class="battery-bar"><span id="battery-fill"></span></div><p id="grid-count">0 / 3 neighborhood systems online</p><button class="activity-button" type="button" id="grid-check">Check the grid ↗</button></div></div>`;
    const selected = new Set();
    $$('.grid-node').forEach(button => button.addEventListener('click', () => {
      if (selected.has(button.dataset.node)) selected.delete(button.dataset.node);
      else selected.add(button.dataset.node);
      button.setAttribute('aria-pressed', String(selected.has(button.dataset.node)));
      button.classList.toggle('is-powered', selected.has(button.dataset.node));
      const count = ['garden', 'tram', 'library'].filter(node => selected.has(node)).length;
      $('#battery-fill').style.width = `${Math.min(100, count * 33.33)}%`;
      $('#grid-count').textContent = `${count} / 3 neighborhood systems online`;
    }));
    $('#grid-check').addEventListener('click', () => {
      if (['garden', 'tram', 'library'].every(node => selected.has(node)) && !selected.has('tower')) finishActivity(era, 'A balanced grid powers shared spaces first. In the real world, storing renewable energy helps match supply with demand.');
      else $('#activity-feedback').textContent = 'The neighborhood is still missing a connection. Power the garden, tram, and reading room; leave the tower sleeping.';
    });
  }
}

function showDiscovery(index) {
  const era = eras[activeIndex];
  const card = $('#discovery-card');
  const wasOpen = !card.hidden && Number($('#discovery-number').textContent) === index + 1;
  $$('.hotspot').forEach((button, buttonIndex) => button.setAttribute('aria-expanded', String(!wasOpen && buttonIndex === index)));
  if (wasOpen) {
    card.hidden = true;
    return;
  }
  currentStoryIndex = index;
  const story = era.discoveries[index];
  $('#discovery-number').textContent = String(index + 1).padStart(2, '0');
  $('#discovery-title').textContent = story.title;
  $('#discovery-text').textContent = story.story;
  $('#discovery-context').textContent = story.context;
  $('#story-progress').textContent = `STORY ${String(index + 1).padStart(2, '0')} OF ${String(era.discoveries.length).padStart(2, '0')}`;
  card.hidden = false;
  playTone(420 + index * 75, 0.1);
}

function switchEra(index, { scroll = false } = {}) {
  activeIndex = (index + eras.length) % eras.length;
  const era = eras[activeIndex];
  body.classList.remove('time-jump');
  void body.offsetWidth;
  body.classList.add('time-jump');
  window.clearTimeout(switchEra.transitionTimer);
  switchEra.transitionTimer = window.setTimeout(() => body.classList.remove('time-jump'), 850);
  body.dataset.era = era.id;
  scene.dataset.era = era.id;
  scene.setAttribute('aria-label', era.sceneAlt);
  $('#cursor-mark').textContent = era.cursor;
  $('#hero-eyebrow').textContent = era.eyebrow;
  const title = $('#hero-title');
  title.replaceChildren(document.createTextNode(`${era.title[0]} `), document.createElement('br'));
  const accent = document.createElement('em');
  accent.textContent = era.title[1];
  title.append(accent);
  $('#hero-description').textContent = era.description;
  $('#scene-coordinates').textContent = era.coordinates;
  $('#scene-index').textContent = String(activeIndex + 1).padStart(2, '0');
  $('#scene-era').textContent = era.sceneLabel;
  $('#scene-date').textContent = `${era.date} · ${era.place.toUpperCase()}`;
  $('#arrival-year').textContent = era.year;
  $('#era-count').innerHTML = `${String(activeIndex + 1).padStart(2, '0')} <i>/</i> 04`;
  $('#timeline-progress').style.width = `${(activeIndex + 1) * 25}%`;
  $$('.era-tab').forEach((tab, tabIndex) => {
    const selected = tabIndex === activeIndex;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
  $('#discovery-card').hidden = true;
  $$('.hotspot').forEach((button, index) => {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', `Discover ${era.name} detail ${index + 1}`);
  });
  renderMission(era);
  renderNotes(era);
  $$('.hotspot').forEach(button => button.dataset.storyCount = era.discoveries.length);
  if (!reducedMotion.matches) scene.animate([{ opacity: .82, transform: 'scale(.99)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
  playTone(330 + activeIndex * 95, 0.16);
  if (scroll) $('#journey').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}

$$('.era-tab').forEach((tab, index) => tab.addEventListener('click', () => switchEra(index)));
$$('.hotspot').forEach((button, index) => button.addEventListener('click', () => showDiscovery(index)));
$('.discovery-close').addEventListener('click', () => {
  $('#discovery-card').hidden = true;
  $$('.hotspot').forEach(button => button.setAttribute('aria-expanded', 'false'));
});
$('#story-previous').addEventListener('click', () => showDiscovery((currentStoryIndex - 1 + eras[activeIndex].discoveries.length) % eras[activeIndex].discoveries.length));
$('#story-next').addEventListener('click', () => showDiscovery((currentStoryIndex + 1) % eras[activeIndex].discoveries.length));
$('#previous-era').addEventListener('click', () => switchEra(activeIndex - 1));
$('#next-era').addEventListener('click', () => switchEra(activeIndex + 1));
$('#reset-progress').addEventListener('click', () => {
  score = 0;
  completedActivities.clear();
  completedQuestions.clear();
  localStorage.removeItem('timeshift-discoveries');
  localStorage.removeItem('timeshift-activities');
  localStorage.removeItem('timeshift-questions');
  $('#score').textContent = '0';
  renderMission(eras[activeIndex]);
});
$('#sound-toggle').addEventListener('click', event => {
  soundOn = !soundOn;
  const button = event.currentTarget;
  button.setAttribute('aria-pressed', String(soundOn));
  button.setAttribute('aria-label', soundOn ? 'Turn sound effects off' : 'Turn sound effects on');
  button.querySelector('span').textContent = soundOn ? 'Effects on' : 'Effects off';
  if (soundOn) playTone(480, 0.12);
});

window.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') || document.activeElement?.closest('button,a')) return;
  if (event.key === 'ArrowRight') switchEra(activeIndex + 1);
  if (event.key === 'ArrowLeft') switchEra(activeIndex - 1);
  if (event.key === 'Escape' && !$('#discovery-card').hidden) {
    $('#discovery-card').hidden = true;
    $$('.hotspot').forEach(button => button.setAttribute('aria-expanded', 'false'));
  }
});

window.addEventListener('pointermove', event => {
  pointerTarget = { x: event.clientX, y: event.clientY };
  if (!pointerFrame) pointerFrame = requestAnimationFrame(moveCursor);
  cursor.classList.add('is-visible');
  if (!reducedMotion.matches && scene.contains(event.target)) {
    const bounds = scene.getBoundingClientRect();
    const horizontal = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const vertical = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    scene.style.setProperty('--orb-x', `${-horizontal * 8}px`);
    scene.style.setProperty('--orb-y', `${-vertical * 6}px`);
    scene.style.setProperty('--land-x', `${horizontal * 4}px`);
    scene.style.setProperty('--land-y', `${vertical * 2}px`);
  }
});
scene.addEventListener('pointerleave', () => {
  ['--orb-x', '--orb-y', '--land-x', '--land-y'].forEach(property => scene.style.setProperty(property, '0px'));
});
window.addEventListener('pointerout', event => {
  if (!event.relatedTarget) cursor.classList.remove('is-visible');
});
function moveCursor() {
  pointerPosition.x += (pointerTarget.x - pointerPosition.x) * 0.78;
  pointerPosition.y += (pointerTarget.y - pointerPosition.y) * 0.78;
  cursor.style.transform = `translate3d(${pointerPosition.x}px,${pointerPosition.y}px,0)`;
  if (Math.abs(pointerTarget.x - pointerPosition.x) + Math.abs(pointerTarget.y - pointerPosition.y) > 0.4) pointerFrame = requestAnimationFrame(moveCursor);
  else pointerFrame = 0;
}
document.addEventListener('pointerover', event => {
  cursor.classList.toggle('is-hovering', Boolean(event.target.closest('button,a')));
});

const canvas = $('#particles');
const context = canvas.getContext('2d', { alpha: true });
function sizeCanvas() {
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(bounds.width * ratio));
  canvas.height = Math.max(1, Math.round(bounds.height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: reducedMotion.matches ? 20 : 44 }, () => ({
    x: Math.random() * bounds.width, y: Math.random() * bounds.height,
    radius: Math.random() * 1.25 + .3, alpha: Math.random() * .46 + .16,
    speed: Math.random() * .18 + .025, phase: Math.random() * Math.PI * 2
  }));
  if (!canvasFrame) drawParticles();
}
function drawParticles() {
  const bounds = canvas.getBoundingClientRect();
  const palette = ['#fff0d0', '#ffe2ba', '#f4f0e5', '#ed9d83'];
  context.clearRect(0, 0, bounds.width, bounds.height);
  stars.forEach((star, index) => {
    if (!reducedMotion.matches) {
      star.y -= star.speed;
      if (star.y < 0) { star.y = bounds.height; star.x = Math.random() * bounds.width; }
    }
    const twinkle = reducedMotion.matches ? 1 : .68 + Math.sin(performance.now() / 900 + star.phase) * .32;
    context.globalAlpha = star.alpha * twinkle;
    context.fillStyle = palette[index % palette.length];
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;
  if (!reducedMotion.matches) canvasFrame = requestAnimationFrame(drawParticles);
  else canvasFrame = 0;
}
window.addEventListener('resize', sizeCanvas, { passive: true });
reducedMotion.addEventListener?.('change', sizeCanvas);

function startScrollMotion() {
  const revealTargets = $$('.journey-section > *, .mission-section > *, .notes-section > *, .note-card, .end-banner, .footer');
  revealTargets.forEach((element, index) => {
    element.classList.add('scroll-reveal');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 75}ms`);
  });
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    body.classList.add('has-scroll-motion');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    revealTargets.forEach(element => observer.observe(element));
  }
  const progress = $('#scroll-progress');
  let progressFrame = 0;
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
    progressFrame = 0;
  };
  window.addEventListener('scroll', () => {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();
}

$('#score').textContent = String(score);
switchEra(0);
sizeCanvas();
startScrollMotion();
