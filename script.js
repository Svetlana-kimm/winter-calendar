const TARGET_YEAR = 2026;
const TARGET_MONTH = 12; // 12 = декабрь
const TOTAL_DAYS = 31;   // все 31 день
const SHUFFLE_SEED = "team-winter-windows-2026";
const NEW_YEAR_TARGET = new Date(2027, 0, 1, 0, 0, 0);

const MONTH_NAMES = {
  1: "ЯНВАРЬ", 2: "ФЕВРАЛЬ", 3: "МАРТ", 4: "АПРЕЛЬ",
  5: "МАЙ", 6: "ИЮНЬ", 7: "ИЮЛЬ", 8: "АВГУСТ",
  9: "СЕНТЯБРЬ", 10: "ОКТЯБРЬ", 11: "НОЯБРЬ", 12: "ДЕКАБРЬ"
};

const WEEKDAY_NAMES = [
  "ВОСКРЕСЕНЬЕ", "ПОНЕДЕЛЬНИК", "ВТОРНИК", "СРЕДА",
  "ЧЕТВЕРГ", "ПЯТНИЦА", "СУББОТА"
];

const ENTRIES = {
  1: {
    title: "Открываем календарь",
    text: "Начинаем потихоньку повышать градус новогоднего *vibe* и заглядываем на праздники к соседям. В Италии к новогоднему столу подают чечевицу: её зёрнышки похожи на монетки и символизируют достаток. А в Греции в первый день года разбивают гранат о порог, чтобы пожелать дому удачи и изобилия. Вот так по-разному можно пожелать одного и того же — чтобы год был добрым. А дальше — больше! 🎄",
    video: "21983138286143.mp4"
  }
};

const STORAGE_KEY = `ny_windows_opened_${TARGET_YEAR}_${TARGET_MONTH}`;
const TEAR_KEY = STORAGE_KEY + "_torn";

function readDays(key) {
  try {
    const days = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(days) ? days : []);
  } catch {
    return new Set();
  }
}

function rememberDay(days, key, day) {
  days.add(day);
  try {
    localStorage.setItem(key, JSON.stringify([...days]));
  } catch {
    // Keep this visit usable when storage is unavailable.
  }
}

const openedDays = readDays(STORAGE_KEY);
const tornDays = readDays(TEAR_KEY);
let tearing = false;
let suppressClick = false;
let isDraggingSheet = false;
let dragStartY = 0;
let currentPullY = 0;

const snowLayer = document.getElementById("snowLayer");
const pineNeedlesGroup = document.getElementById("pineNeedlesGroup");
const grid = document.getElementById("calendarGrid");
const tearSheet = document.getElementById("tearSheet");
const tearMonthLabel = document.getElementById("tearMonthLabel");
const tearDayNumber = document.getElementById("tearDayNumber");
const tearWeekdayLabel = document.getElementById("tearWeekdayLabel");
const tearHint = document.getElementById("tearHint");
const firstDoorLink = document.getElementById("firstDoorLink");
const tearPad = document.getElementById("tearPad");
const dayDialog = document.getElementById("dayDialog");
const dialogContent = document.getElementById("dialogContent");
dayDialog.querySelector(".dialog-close").addEventListener("click", () => dayDialog.close());
dayDialog.addEventListener("click", (event) => {
  if (event.target === dayDialog) dayDialog.close();
});

dayDialog.addEventListener("close", () => {
  if (!dayDialog.open) dialogContent.querySelector("video")?.pause();
});

function showDayCard(day, source) {
  if (dayDialog.open) return;
  const origin = source.getBoundingClientRect();
  const card = buildInlineCardElement(day, getEntry(day));
  dialogContent.replaceChildren(card);
  dayDialog.style.setProperty("--from-x", (origin.left + origin.width / 2 - window.innerWidth / 2) + "px");
  dayDialog.style.setProperty("--from-y", (origin.top + origin.height / 2 - window.innerHeight / 2) + "px");
  dayDialog.showModal();
}

// Пышные веточки и пучки хвои вдоль основной ветки
function buildLushPineNeedles() {
  if (!pineNeedlesGroup) return;
  pineNeedlesGroup.innerHTML = "";
  const svgNS = "http://www.w3.org/2000/svg";
  const shades = ["#255c40", "#2f6e4e", "#3d8560", "#1f4d35", "#48946c"];

  const segments = 84;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = t * 1200;
    const y =
      54 +
      Math.sin(t * Math.PI * 3.2) * 28 -
      Math.cos(t * Math.PI * 1.4) * 12;

    const tufts = 6;
    for (let k = 0; k < tufts; k++) {
      const spread = (k - 2.5) * 6.5;
      const angle = -1.05 + k * 0.42 + Math.sin(i * 0.7 + k) * 0.16;
      const len = 23 + ((i * 9 + k * 13) % 14);
      const x2 = x + spread + Math.cos(angle) * len;
      const y2 = y + Math.sin(angle) * len;

      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", (x + spread * 0.35).toFixed(1));
      line.setAttribute("y1", y.toFixed(1));
      line.setAttribute("x2", x2.toFixed(1));
      line.setAttribute("y2", y2.toFixed(1));
      line.setAttribute("stroke", shades[(i + k) % shades.length]);
      line.setAttribute("stroke-width", k % 2 === 0 ? "3.5" : "2.7");
      pineNeedlesGroup.appendChild(line);
    }
  }
}

function hangPineOrnaments() {
  const stem = document.getElementById("pineGarlandStem");
  const ornaments = document.getElementById("pineOrnaments");
  if (!ornaments || typeof stem?.getTotalLength !== "function") return;
  const length = stem.getTotalLength();

  const decorations = [
    [.09, 27, "red"], [.19, 23, "bow"], [.30, 32, "gold"], [.42, 23, "red"],
    [.54, 36, "bow"], [.65, 25, "gold"], [.76, 29, "red"], [.86, 24, "bow"], [.94, 28, "gold"]
  ];
  ornaments.innerHTML = decorations.map(([position, drop, style]) => {
    const point = stem.getPointAtLength(length * position);
    const bow = '<path d="M0 0 L-11 -6 Q-15 -4 -11 7 L0 2 L11 7 Q15 -4 11 -6 Z" fill="#a42638"/><path d="M-2 2 L-7 12 M2 2 L7 12" stroke="#862438" stroke-width="2.6" stroke-linecap="round"/><circle r="2.5" fill="#dc5262"/>';
    const bauble = style === "gold"
      ? '<path d="M0 0 Q12 12 0 24 Q-12 12 0 0Z" fill="#d49a42"/><path d="M-1 5 Q-4 10 -2 15" stroke="#ffe5a9" stroke-width="1.4" stroke-linecap="round"/>'
      : '<circle cy="8" r="8.5" fill="#aa2d40"/><circle cx="-2.5" cy="5" r="2.2" fill="#f7c39f"/>';
    return `<g transform="translate(${point.x} ${point.y})">
      <path d="M0 0 V${drop}" stroke="#9d703f" stroke-width="1.4"/>
      <g transform="translate(0 ${drop})">${style === "bow" ? bow : bauble}</g>
    </g>`;
  }).join("");
}

function createSnowflakes(count = 35) {
  const flakes = ["❄", "•", "✦"];
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${10 + Math.random() * 11}px`;
    flake.style.opacity = `${0.41 + Math.random() * 0.47}`;
    const duration = 9 + Math.random() * 10;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `-${Math.random() * duration}s`;
    snowLayer.appendChild(flake);
  }
}

function createSeededRandom(seedStr) {
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return function () {
    hash += 0x6d2b79f5;
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getShuffledDays(total, seed) {
  const days = Array.from({ length: total }, (_, idx) => idx + 1);
  const rand = createSeededRandom(seed);
  for (let i = days.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [days[i], days[j]] = [days[j], days[i]];
  }
  return days;
}


function getUnlockedDayLimit() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  if (year > TARGET_YEAR || (year === TARGET_YEAR && month > TARGET_MONTH)) {
    return TOTAL_DAYS;
  }
  if (year === TARGET_YEAR && month === TARGET_MONTH) {
    return Math.min(day, TOTAL_DAYS);
  }
  return 0;
}

function getWeekdayForDay(dayNumber) {
  const dateObj = new Date(TARGET_YEAR, TARGET_MONTH - 1, dayNumber);
  return WEEKDAY_NAMES[dateObj.getDay()] || "";
}

function getEntry(day) {
  return ENTRIES[day] || {
    title: `День ${day}`,
    text: "Заметка для этого дня скоро появится.",
    image: "",
    linkUrl: "",
    linkText: "Открыть ссылку"
  };
}

const INTRO_SHEET = 0;
const introDate = new Date(TARGET_YEAR, TARGET_MONTH - 1, INTRO_SHEET);

function hasTornIntroSheet() {
  return tornDays.has(INTRO_SHEET);
}

function renderTearCalendar() {
  if (tearing) return;
  const hasTorn = hasTornIntroSheet();
  tearPad.classList.toggle("has-tear-traces", hasTorn);
  tearMonthLabel.textContent = MONTH_NAMES[hasTorn ? TARGET_MONTH : introDate.getMonth() + 1];
  tearDayNumber.textContent = String(hasTorn ? 1 : introDate.getDate());
  tearWeekdayLabel.textContent = getWeekdayForDay(hasTorn ? 1 : INTRO_SHEET);
  tearSheet.classList.toggle("is-final-sheet", hasTorn);
  tearSheet.setAttribute("aria-label", hasTorn
    ? "1 декабря. Перейти к дверце № 1"
    : "Потяните вниз или нажмите, чтобы оторвать лист");
  tearHint.hidden = hasTorn;
  firstDoorLink.hidden = !hasTorn;
}

function completeTearSheet() {
  if (tearing || openingDoor || hasTornIntroSheet()) return;

  tearing = true;
  const nextSheet = document.createElement("div");
  nextSheet.className = "tear-next-sheet";
  nextSheet.setAttribute("aria-hidden", "true");
  const nextBody = tearSheet.querySelector(".tear-body").cloneNode(true);
  nextBody.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
  nextBody.querySelector(".tear-day").textContent = "1";
  nextBody.querySelector(".tear-weekday").textContent = getWeekdayForDay(1);
  nextSheet.appendChild(nextBody);
  tearPad.style.setProperty("--binding-height", tearSheet.offsetTop + "px");
  tearSheet.before(nextSheet);
  tearSheet.style.setProperty("--pull-transform", tearSheet.style.transform || "translateY(0)");
  resetPull();
  tearSheet.classList.add("torn-away");
  tearPad.classList.add("has-tear-traces");

  rememberDay(tornDays, TEAR_KEY, INTRO_SHEET);

  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 680;
  setTimeout(() => {
    nextSheet.remove();
    tearing = false;
    tearSheet.classList.remove("torn-away");
    renderTearCalendar();
  }, delay);
}

function resetPull() {
  isDraggingSheet = false;
  currentPullY = 0;
  tearSheet.classList.remove("dragging");
  tearSheet.style.transform = "";
  tearSheet.style.opacity = "";
}

tearSheet.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  suppressClick = false;
  if (tearing || openingDoor || hasTornIntroSheet()) return;

  isDraggingSheet = true;
  dragStartY = e.clientY;
  currentPullY = 0;
  tearSheet.setPointerCapture(e.pointerId);
  tearSheet.classList.add("dragging");
});

tearSheet.addEventListener("pointermove", (e) => {
  if (!isDraggingSheet || !e.isPrimary) return;
  if (Math.abs(e.clientY - dragStartY) >= 10) suppressClick = true;
  const deltaY = Math.max(0, e.clientY - dragStartY);
  currentPullY = Math.min(deltaY, 150);
  const rotateDeg = currentPullY * 0.08;
  const pullOpacity = Math.max(0.15, 1 - currentPullY / 170);
  tearSheet.style.transform = `translateY(${currentPullY}px) rotate(${rotateDeg}deg)`;
  tearSheet.style.opacity = String(pullOpacity);
});

tearSheet.addEventListener("pointerup", (e) => {
  if (!isDraggingSheet || !e.isPrimary) return;
  if (currentPullY >= 55) completeTearSheet();
  else resetPull();
});

tearSheet.addEventListener("pointercancel", resetPull);
tearSheet.addEventListener("lostpointercapture", resetPull);
function activateTearSheet() {
  if (tearing) return;
  if (hasTornIntroSheet()) scrollToFirstDoor();
  else completeTearSheet();
}

tearSheet.addEventListener("click", (e) => {
  if (!suppressClick || e.detail === 0) activateTearSheet();
  suppressClick = false;
});

tearSheet.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    activateTearSheet();
  }
});

function buildInlineCardElement(day, entry) {
  const card = document.createElement("div");
  card.className = "day-card";

  const header = document.createElement("div");
  header.className = "w-card-header";
  header.innerHTML = `<time class="w-card-day" datetime="${TARGET_YEAR}-12-${String(day).padStart(2, "0")}">${day} декабря</time><span class="card-seal" aria-hidden="true">✦</span>`;

  const title = document.createElement("h2");
  title.id = "dialogTitle";
  title.className = "w-card-title";
  title.textContent = entry.title;

  const body = document.createElement("div");
  body.className = "w-card-body";
  for (const [index, part] of entry.text.split(/\*([^*]+)\*/).entries()) {
    if (index % 2 === 0) {
      body.appendChild(document.createTextNode(part));
    } else {
      const emphasis = document.createElement("em");
      emphasis.textContent = part;
      body.appendChild(emphasis);
    }
  }

  card.appendChild(header);
  card.appendChild(title);
  card.appendChild(body);

  if (entry.image) {
    const img = document.createElement("img");
    img.className = "w-card-img";
    img.src = entry.image;
    img.alt = entry.title;
    card.appendChild(img);
  }

  if (entry.video) {
    const video = document.createElement("video");
    video.className = "w-card-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", "Видео на " + day + " декабря");
    video.src = entry.video;
    card.appendChild(video);
  }

  if (entry.linkUrl) {
    const link = document.createElement("a");
    link.className = "w-card-link";
    link.href = entry.linkUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = entry.linkText || "Открыть ссылку";
    card.appendChild(link);
  }

  return card;
}

const doorDesigns = [
  ["arch","cranberry","wreath"],
  ["double","mint","stars"],
  ["fan","honey","bell"],
  ["planks","plum","bow"],
  ["round","forest","snowflake"],
  ["diamond","blue","stars"],
  ["sidelight","cream","wreath"],
  ["arch","navy","moon"],
  ["double","cranberry","candy"],
  ["cross","forest","bell"],
  ["fan","mint","snowflake"],
  ["planks","honey","heart"],
  ["round","plum","bow"],
  ["diamond","cream","moon"],
  ["sidelight","blue","stars"],
  ["arch","forest","bell"],
  ["double","navy","snowflake"],
  ["cross","cranberry","wreath"],
  ["fan","plum","stars"],
  ["planks","mint","candy"],
  ["round","honey","moon"],
  ["diamond","navy","heart"],
  ["sidelight","cranberry","bow"],
  ["cross","blue","bell"],
  ["double","honey","wreath"],
  ["arch","cream","heart"],
  ["fan","forest","bow"],
  ["round","blue","candy"],
  ["planks","cranberry","snowflake"],
  ["diamond","mint","wreath"],
  ["sidelight","navy","starburst"]
];

const doorOrnaments = {
  "stars": "✦",
  "bell": "♢",
  "bow": "⋈",
  "snowflake": "❄",
  "moon": "☾",
  "candy": "◒",
  "heart": "♥",
  "starburst": "✷",
  "wreath": ""
};

const orderedDays = getShuffledDays(TOTAL_DAYS, SHUFFLE_SEED).filter(day => day !== TOTAL_DAYS);

for (let index = 1; index < orderedDays.length; index += 1) {
  const previousPaint = doorDesigns[orderedDays[index - 1] - 1][1];
  if (doorDesigns[orderedDays[index] - 1][1] !== previousPaint) continue;
  const nextIndex = orderedDays.findIndex((day, position) =>
    position > index && doorDesigns[day - 1][1] !== previousPaint
  );
  if (nextIndex !== -1) {
    [orderedDays[index], orderedDays[nextIndex]] = [orderedDays[nextIndex], orderedDays[index]];
  } else {
    const insertAt = orderedDays.findIndex((day, position) =>
      position > 0 && position < index &&
      doorDesigns[day - 1][1] !== previousPaint &&
      doorDesigns[orderedDays[position - 1] - 1][1] !== previousPaint
    );
    orderedDays.splice(insertAt, 0, ...orderedDays.splice(index));
    break;
  }
}

const finalePaint = doorDesigns[TOTAL_DAYS - 1][1];
if (doorDesigns[orderedDays.at(-1) - 1][1] === finalePaint) {
  const lastDay = orderedDays.pop();
  const insertAt = orderedDays.findIndex((day, index) =>
    index > 0 && doorDesigns[day - 1][1] !== finalePaint &&
    doorDesigns[orderedDays[index - 1] - 1][1] !== finalePaint
  );
  orderedDays.splice(insertAt, 0, lastDay);
}
orderedDays.push(TOTAL_DAYS);

const contrastingFrames = {
  cranberry: ["1", "0", "3"],
  mint: ["2", "3", "1"],
  honey: ["0", "3", "2"],
  plum: ["1", "0", "3"],
  forest: ["1", "2", "3"],
  blue: ["1", "2", "0"],
  cream: ["3", "0", "2"],
  navy: ["1", "2", "0"]
};

const doorFrames = [];
for (const [index, day] of orderedDays.entries()) {
  const paint = doorDesigns[day - 1][1];
  const candidates = contrastingFrames[paint];
  const previousFrame = doorFrames.at(-1);
  const beforeFinale = index === TOTAL_DAYS - 2;
  doorFrames.push(day === TOTAL_DAYS ? "2" : candidates.find(frame =>
    frame !== previousFrame && (!beforeFinale || frame !== "2")
  ));
}

function createPorchArtwork(kind, variant) {
  const canvas = document.createElement("canvas");
  canvas.width = 100;
  canvas.height = 150;
  const context = canvas.getContext?.("2d");
  if (!context) return "";

  let seed = 417 + variant * 171;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  function stroke(points, color, width) {
    context.beginPath();
    for (const [index, [x, y]] of points.entries()) {
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.lineWidth = width;
    context.strokeStyle = color;
    context.stroke();
  }

  context.lineCap = "round";
  context.lineJoin = "round";

  if (kind === "tree") {
    const height = [124, 110, 130, 98][variant];
    const spread = [44, 47, 39, 46][variant];
    const greens = [
      ["#283f35", "#476b56", "#63816c"],
      ["#314c45", "#52796c", "#75928a"],
      ["#203e34", "#38644c", "#507a61"],
      ["#3d4931", "#5d7049", "#7c9062"]
    ][variant];
    stroke([[50, 143], [49, 141 - height]], "#6c4837", 5);

    for (let layer = 12; layer >= 0; layer -= 1) {
      const fraction = (layer + 1) / 13;
      const y = 135 - height * (1 - fraction);
      for (const direction of [-1, 1]) {
        const length = spread * Math.pow(fraction, .76) * (.8 + random() * .2);
        const rise = 4 + random() * 7;
        const curve = [[50, y - 6], [50 + direction * length * .54, y], [50 + direction * length, y + rise]];
        stroke(curve, greens[0], 2.5);
        for (let needle = 0; needle < 56; needle += 1) {
          const along = random();
          const x = 50 + direction * length * along;
          const branchY = y - 5 + (rise + 5) * along;
          const tip = 3.5 + random() * (3 + fraction * 10);
          stroke([[x, branchY], [x + direction * tip * .65, branchY + (random() - .42) * tip * 2]], greens[needle % 3], 1.65);
        }
        const snowEnd = length * (.59 + random() * .34);
        stroke([[50, y - 7], [50 + direction * snowEnd * .55, y - 4], [50 + direction * snowEnd, y + rise * .49]], "#b0c6c4", 4.1);
        stroke([[50, y - 8.4], [50 + direction * snowEnd * .55, y - 5.3], [50 + direction * snowEnd, y + rise * .49 - 1.2]], "#f3f4e9", 2.4);
      }
    }
    stroke([[50, 144], [41, 145], [35, 144]], "#eaf1ed", 3.5);
    return canvas.toDataURL();
  }

  const metal = ["#47352e", "#303b3b", "#4d3b35", "#284743"][variant];
  const y = [31, 48, 28, 38][variant];
  const bulbWidth = [26, 35, 23, 30][variant];
  const light = context.createRadialGradient(50, y + 13, 3, 50, y + 13, 38);
  light.addColorStop(0, "#ffda7da8");
  light.addColorStop(.5, "#efad4b46");
  light.addColorStop(1, "#efad4b00");
  context.fillStyle = light;
  context.fillRect(10, y - 26, 80, 80);
  stroke([[49, y + 27], [49, 140]], metal, 6);
  stroke([[48, y + 31], [48, 137]], "#9d856c", 1.1);
  stroke([[42, 139], [56, 139]], metal, 4);
  stroke([[37, 144], [61, 144]], metal, 4);
  if (variant === 1 || variant === 3) {
    stroke([[49, 116], [46, 110], [49, 103], [53, 110], [49, 116]], "#9d856c", 1.6);
  }

  const edges = [
    [50 - bulbWidth / 2, y], [50 + bulbWidth / 2, y],
    [50 + bulbWidth * .33, y + 26], [50 - bulbWidth * .33, y + 26]
  ];
  context.beginPath();
  context.moveTo(...edges[0]);
  for (const point of edges.slice(1)) context.lineTo(...point);
  context.closePath();
  const glass = context.createLinearGradient(41, y, 59, y + 27);
  glass.addColorStop(0, "#fff3c8");
  glass.addColorStop(.46, "#ffda7b");
  glass.addColorStop(1, "#cd7941");
  context.fillStyle = glass;
  context.fill();
  stroke([...edges, edges[0]], metal, 2.8);
  stroke([[50, y + 1], [50, y + 25]], metal, 1.5);
  stroke([[45, y + 5], [44, y + 16]], "#fff6d1", 1.5);
  stroke([[50 - bulbWidth * .62, y], [50, y - (variant === 1 ? 9 : 15)], [50 + bulbWidth * .62, y]], metal, 4);
  stroke([[50 - bulbWidth * .54, y - 2], [49, y - (variant === 1 ? 10 : 16)], [50 + bulbWidth * .31, y - 5]], "#f7efe1", 2.2);
  stroke([[50, y - 14], [50, y - 20]], metal, 2.6);
  stroke([[41, 145], [50, 146], [63, 145]], "#e7eeea", 3);
  return canvas.toDataURL();
}

const porchArtwork = Object.fromEntries(
  ["tree", "lamp"].map(kind => [kind, Array.from({ length: 4 }, (_, variant) => createPorchArtwork(kind, variant))])
);


let openingDoor = false;

function renderGrid() {
  const maxDay = getUnlockedDayLimit();
  grid.innerHTML = "";

  orderedDays.forEach((day, index) => {
    const isUnlocked = day <= maxDay && Object.hasOwn(ENTRIES, day);
    const isOpened = openedDays.has(day);

    const unit = document.createElement("div");
    unit.className = "window-unit";
    unit.dataset.day = String(day);
    if (day === 1) unit.id = "day-1";
    if (!isUnlocked) unit.classList.add("locked");

    const [shape, paint, ornament] = doorDesigns[day - 1];
    unit.dataset.shape = shape;
    unit.dataset.paint = paint;
    unit.dataset.ornament = ornament;
    unit.dataset.frame = doorFrames[index];
    unit.dataset.label = String((day - 1) % 4);
    const scenery = (day - 1) % 4;
    unit.dataset.scenery = String(scenery);
    const leftKind = scenery === 0 || scenery === 2 ? "lamp" : "tree";
    const rightKind = scenery === 1 || scenery === 2 ? "lamp" : "tree";
    const left = porchArtwork[leftKind][Math.floor((day - 1) / 4) % 4];
    const right = porchArtwork[rightKind][(Math.floor((day - 1) / 4) + 2) % 4];
    if (left && right) {
      unit.classList.add("has-porch-art");
      unit.style.setProperty("--porch-left-art", 'url("' + left + '")');
      unit.style.setProperty("--porch-right-art", 'url("' + right + '")');
    }

    const frame = document.createElement("div");
    frame.className = "window-frame";


    const door = document.createElement("button");
    door.type = "button";
    door.className = "window-door";
    const statusText = !isUnlocked ? "Скоро" : isOpened ? "Открыто" : "Открыть";
    door.disabled = !isUnlocked;
    door.setAttribute("aria-label", day + " декабря. " + statusText);
    door.innerHTML = `
      <span class="stamp-art" aria-hidden="true">
        <span class="stamp-star stamp-star-left">✦</span>
        <span class="stamp-star stamp-star-right">✧</span>
        ${[2, 10, 19, 23, 27].includes(day) ? '<span class="porch-wreath"></span>' : ""}
        <span class="porch-light"></span>
        <span class="porch-decoration porch-left"></span>
        <span class="porch-decoration porch-right"></span>
        <span class="illustrated-door">
          <span class="door-glass"></span>
          <span class="door-panel"></span>
          <span class="door-knob"></span>
          <span class="door-ornament">${doorOrnaments[ornament]}</span>
        </span>
        <span class="door-snow"></span>
      </span>
      <span class="window-num-badge">${day}</span>
      <span class="window-day-status">${statusText}</span>
    `;

    door.addEventListener("click", async () => {
      if (!isUnlocked || dayDialog.open || openingDoor || tearing) return;
      openingDoor = true;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const panel = door.querySelector(".illustrated-door");
      door.classList.add("is-opening");

      if (!reducedMotion) {
        const swing = panel.animate(
          [{ transform: "rotateY(0)" }, { transform: "rotateY(-112deg)" }],
          { duration: 960, easing: "cubic-bezier(.32,.05,.23,1)", fill: "forwards" }
        );
        try {
          await swing.finished;
        } catch {
          door.classList.remove("is-opening");
          openingDoor = false;
          return;
        }
        swing.cancel();
      }

      openingDoor = false;
      if (!grid.contains(door) || day > getUnlockedDayLimit() || dayDialog.open) {
        door.classList.remove("is-opening");
        return;
      }
      rememberDay(openedDays, STORAGE_KEY, day);
      door.querySelector(".window-day-status").textContent = "Открыто";
      door.setAttribute("aria-label", day + " декабря. Открыть карточку снова");
      showDayCard(day, frame);
      dayDialog.addEventListener("close", () => door.classList.remove("is-opening"), { once: true });
    });

    frame.appendChild(door);
    unit.appendChild(frame);

    const sill = document.createElement("div");
    sill.className = "window-sill";
    unit.appendChild(sill);

    grid.appendChild(unit);
  });
}

let displayedDate;

function updateCountdown() {
  const now = new Date();
  const date = now.toDateString();
  if (date !== displayedDate) {
    displayedDate = date;
    renderGrid();
    renderTearCalendar();
  }
  const diff = NEW_YEAR_TARGET - now;
  const countdownTitle = document.getElementById("countdownTitle");

  if (diff <= 0) {
    countdownTitle.textContent = "С Новым годом!";
    document.getElementById("cdDays").textContent = "00";
    document.getElementById("cdHours").textContent = "00";
    document.getElementById("cdMinutes").textContent = "00";
    document.getElementById("cdSeconds").textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("cdDays").textContent = String(days).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cdMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("cdSeconds").textContent = String(seconds).padStart(2, "0");
}

function scrollToFirstDoor() {
  const firstWindow = document.getElementById("day-1");
  if (!firstWindow) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  firstWindow.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  const door = firstWindow.querySelector(".window-door");
  if (!door.disabled) door.focus({ preventScroll: true });
}

firstDoorLink.addEventListener("click", (event) => {
  event.preventDefault();
  scrollToFirstDoor();
});

buildLushPineNeedles();
hangPineOrnaments();
createSnowflakes();
updateCountdown();
setInterval(updateCountdown, 1000);











