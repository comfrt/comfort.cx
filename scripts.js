      const images = [
    "https://files.catbox.moe/hb2537.png"
  ];

  const randomIndex = Math.floor(Math.random() * images.length);
  document.getElementById("sona").src = images[randomIndex];

  
const images2 = [
  "https://files.catbox.moe/rkxylh.png",
  "https://files.catbox.moe/zm95nx.png",
  "./gfx/deco/pagedoll.png"
];

const pixelSrc = "./gfx/deco/pagedoll.png"; 
const random2Index = Math.floor(Math.random() * images2.length);
const chosenSrc = images2[random2Index];

const dolly2 = document.getElementById("dolly2");
dolly2.src = chosenSrc;


dolly2.classList.remove("dolly-resize", "dolly-pixel");

if (chosenSrc === pixelSrc) {
  dolly2.classList.add("dolly-pixel");
} else {
  dolly2.classList.add("dolly-resize");
}

const copyBtn1 = document.getElementById('copy-btn1');
const copyBtn2 = document.getElementById('copy-btn2');
const textElement1 = document.getElementById('copyme1');
const textElement2 = document.getElementById('copyme2');
const status = document.getElementById('copyStatus');

let resetTimer;

async function copyText(sourceElement) {
  try {
    await navigator.clipboard.writeText(sourceElement.value);
    status.textContent = 'Nice, it’s copied :]';

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      status.textContent = 'Click to copy it to clipboard! You need to host it, though.';
    }, 2000);
  } catch (err) {
    console.error('Yo, why did it fail!!!: ', err);
  }
}

copyBtn1.addEventListener('click', () => copyText(textElement1));
copyBtn2.addEventListener('click', () => copyText(textElement2));


  const USER_ID = 'comfort';
  const BASE = `https://api.stats.fm/api/v1/users/comfort/streams`;

  async function loadLastPlayed() {
    const container = document.getElementById('now-playing');

    try {

      const currentRes = await fetch(`${BASE}/current`);
      const currentData = await currentRes.json();

      if (currentData.item && currentData.item.track) {
        renderTrack(container, currentData.item.track, true);
        return;
      }


      const recentRes = await fetch(`${BASE}/recent`);
      const recentData = await recentRes.json();

      if (recentData.items && recentData.items.length > 0) {
        renderTrack(container, recentData.items[0].track, false);
      } else {
        container.textContent = '';
      }
    } catch (err) {
      container.textContent = '';
      console.error(err);
    }
  }

  function renderTrack(el, track, isPlaying) {
    const title = track.name;
    const artists = track.artists.map(a => a.name).join(', ');

    el.innerHTML = `
          <span>${title} — ${artists}</span>
      </a>
    `;
  }

  loadLastPlayed();
