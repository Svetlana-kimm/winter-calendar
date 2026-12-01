const TARGET_YEAR = 2026;
const TARGET_MONTH = 12; // 12 = декабрь
const TOTAL_DAYS = 31;   // все 31 день
const SHUFFLE_SEED = "team-winter-windows-2026";
const NEW_YEAR_TARGET = new Date("2027-01-01T00:00:00+03:00");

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
  "1": {
    "title": "Открываем календарь",
    "text": "Начинаем потихоньку повышать градус новогоднего *vibe* и заглядываем на праздники к соседям. В Италии к новогоднему столу подают чечевицу: её зёрнышки похожи на монетки и символизируют достаток. А в Греции в первый день года разбивают гранат о порог, чтобы пожелать дому удачи и изобилия. Вот так по-разному можно пожелать одного и того же — чтобы год был добрым. А дальше — больше! 🎄",
    "videos": [
      {
        "src": "media/21983138286143.mp4",
        "caption": "Котик в шапке Деда Мороза танцует на снежном фоне"
      }
    ]
  },
  "2": {
    "title": "Мандарины в шоколаде и первая загадка",
    "text": "Дольки в тёмном шоколаде, сверху фисташки и немного соли. На тарелке выглядят нарядно, а работы на десять минут.\n\nРазберите 3 мандарина на дольки и промокните салфеткой. Растопите 80 г тёмного шоколада, окуните дольки наполовину и выложите на пергамент. Посыпьте рублеными фисташками и щепоткой крупной соли. Уберите в холодильник на 15–20 минут.\n\nИ не забудьте порадовать своих хвостиков шапочкой!\n\n**Загадка.** Часы пробили шесть раз. От первого до шестого удара прошло пять секунд. Удары идут через равные промежутки. Сколько секунд пройдёт от первого до двенадцатого удара?"
  },
  "3": {
    "title": "Кто на фото? № 1",
    "text": "Открываем детский фотоархив команды. Кто из коллег на этом снимке? Запомните свою первую догадку, особенно если потом передумаете."
  },
  "4": {
    "title": "Новый год в Эквадоре",
    "text": "В Эквадоре уходящий год можно увидеть своими глазами. Там делают фигуры из бумаги и картона, которые называют *años viejos* — «старые годы». Они могут изображать известных людей или обыгрывать события года. В Кито такие фигуры выставляют на конкурсах, а в новогоднюю ночь их сжигают, символически прощаясь с прошлым годом.\n\nКлассические домашние чучела набивают опилками, газетами или соломой, наряжают в старую одежду и надевают на них маски седовласых стариков."
  },
  "5": {
    "title": "Три фильма для начала декабря",
    "text": "- **«Клаус»** — мультфильм о том, как один добрый поступок запускает целую цепочку. Хороший выбор, если хочется чего-то тёплого.\n- **«Один дома»** — рождественский хаос, семейство Маккаллистеров и дом, в котором у гирлянд явно не было бюджета.\n- **«Чародеи»** — советская сказка про институт волшебства. Даже там к концу года есть рабочие интриги и задачи, которые надо успеть до полуночи."
  },
  "6": {
    "title": "Партия мемов № 1",
    "text": "Ну как же без мемов!",
    "videos": [
      {
        "src": "media/edited/21983131798079.mp4",
        "caption": "Когда снова идёшь к опытному коллеге за помощью"
      },
      {
        "src": "media/edited/21983133895231.mp4",
        "caption": "Когда собралась домой, а на часах ещё 10:27"
      }
    ]
  },
  "7": {
    "title": "Декабрьский плейлист",
    "text": "Начинаем со *Snowman*, потом включаем соул, диско и песни, которым сложно не подпевать. Можно поставить за работой, по дороге домой или пока распутываете гирлянду.\n\n1. Sia — *Snowman* ⭐\n2. Vince Guaraldi Trio — *Christmas Time Is Here (Instrumental)*\n3. Ella Fitzgerald — *Sleigh Ride*\n4. Bill Withers — *Lovely Day*\n5. Fleetwood Mac — *Dreams*\n6. Stevie Wonder — *Sir Duke*\n7. Earth, Wind & Fire — *September*\n8. Whitney Houston — *I Wanna Dance with Somebody (Who Loves Me)*\n9. Roxette — *The Look*\n10. a-ha — *Take On Me*\n11. Daft Punk feat. Pharrell Williams — *Get Lucky*\n12. Wham! — *Last Christmas*\n13. ABBA — *Happy New Year*"
  },
  "8": {
    "title": "Глинтвейн с апельсином и кардамоном",
    "text": "На 3–4 кружки возьмите 750 мл сухого красного вина, 1 апельсин, 2 палочки корицы, 4 бутона гвоздики, 1 звёздочку бадьяна и 2 слегка раздавленные коробочки кардамона. Половину апельсина нарежьте и прогрейте с вином и специями на слабом огне до лёгкого пара. До кипения не доводите. Накройте на 10 минут, затем добавьте ложку мёда по вкусу. В каждую кружку положите свежий кружок апельсина.\n\n**Безалкогольная версия.** Возьмите 500 мл тёмного виноградного сока и 250 мл несладкого яблочного. Специи оставьте те же, а мёд добавляйте после пробы."
  },
  "9": {
    "title": "Сто восемь ударов до Нового года",
    "text": "В Японии есть буддийская традиция *дзёя-но канэ*. В канун Нового года в храмах звонят в колокол 108 раз. В буддийской традиции это число связывают с земными желаниями и страстями, а звон символизирует освобождение от них перед новым годом."
  },
  "10": {
    "title": "Кто на фото? № 2",
    "text": "Представьте, что этот ребёнок сейчас подключится к нашему созвону. Кого вы узнали бы первым?"
  },
  "11": {
    "title": "Перепутанные коробки",
    "text": "В одной коробке только мандарины, в другой только конфеты, в третьей и то и другое. На коробках есть подписи, но **все три неверные**. Из какой коробки нужно достать одну штуку, чтобы правильно подписать все три?",
    "videos": [
      {
        "src": "media/edited/22006235204159.mp4",
        "caption": "Как воспринимается информация на работе после обеда"
      }
    ]
  },
  "12": {
    "title": "Три зимних путешествия",
    "text": "- **«Полярный экспресс»** — ночной поезд, снег за окном и горячий шоколад. То, что нужно для вечера под пледом.\n- **«Рождественские хроники»** — приключение на одну очень длинную ночь. Санта в исполнении Курта Рассела здесь один из главных поводов смотреть.\n- **«Серебряные коньки»** — зимний Петербург, замёрзшие каналы и романтическая история на льду."
  },
  "13": {
    "title": "Партия мемов № 2",
    "text": "Ура, снова мемы!",
    "videos": [
      {
        "src": "media/edited/21983134353983.mp4",
        "caption": "Базовый диалог с коллегами в середине рабочего дня"
      },
      {
        "src": "media/edited/21983132977727.mp4",
        "caption": "Когда руководитель попросил решить вопрос оперативно"
      }
    ]
  },
  "14": {
    "title": "Печёные яблоки и загадка про гирлянду",
    "text": "Разрежьте 2 яблока пополам и выньте сердцевину. Положите в каждую половинку немного сливочного масла, несколько листиков свежего тимьяна и половину чайной ложки мёда. Запекайте при 180 °C около 20–25 минут, до мягкости. Подавайте с ложкой густого йогурта или шариком ванильного мороженого.\n\nЧабрецом часто называют тимьян ползучий. Тимьян обыкновенный — другой вид того же рода. Именно его удобно взять для этого рецепта.\n\n**Загадка.** В ряд висят красная, золотая, синяя и зелёная лампочки. Красная — сразу слева от золотой. Синяя — правее золотой. Зелёная висит с краю и не соседствует с красной. Какой порядок слева направо?"
  },
  "15": {
    "title": "Письмо себе в январь",
    "text": "Напишите пару строк себе в январь. После праздников будет приятно вспомнить, чем вы гордились в этом году и чего ждали от следующего. Можно начать так: «В этом году мне удалось…», «В январе хочу попробовать…» или «А вот это я разрешаю себе делать проще…».\n\nСпрячьте письмо до конца января или отдайте мне на хранение.",
    "videos": [
      {
        "src": "media/edited/22006078179903.mp4",
        "caption": "Мотивационное обращение на фоне зимнего двора"
      }
    ]
  },
  "16": {
    "title": "День декора",
    "text": "Время декора! Вот два туториала, чтобы добавить дому немного праздника.",
    "videos": [
      {
        "src": "media/edited/21983131601471.mp4",
        "caption": "Объёмная подвеска из цветной бумаги"
      },
      {
        "src": "media/edited/21983131404863.mp4",
        "caption": "Бумажная звезда из пяти деталей"
      }
    ]
  },
  "17": {
    "title": "Кто на фото? № 3",
    "text": "Ещё один снимок из детского фотоархива. Кто из коллег на этой фотографии?"
  },
  "18": {
    "title": "Картофельные розочки с пармезаном",
    "text": "Идея для гарнира, который выглядит нарядно и делается из обычной картошки.\n\nТонко нарежьте 3 картофелины. Перемешайте ломтики с 2 ст. л. масла, копчёной паприкой и солью. Выложите по 8–10 ломтиков внахлёст, сверните и поставьте в смазанную форму для маффинов. Посыпьте пармезаном и запекайте при 200 °C 35–45 минут, пока края не зарумянятся, а середина не станет мягкой."
  },
  "19": {
    "title": "Когда хочется посмеяться",
    "text": "- **«Эльф»** — человек, выросший среди эльфов, приезжает в Нью-Йорк и ведёт себя так, будто весь город по ошибке забыл про Рождество.\n- **«Гринч» (2018)** — мультфильм для вечера, когда даже праздничное настроение нужно сначала уговорить.\n- **«Ёлки» (2010)** — несколько историй из разных городов, которые успевают пересечься до полуночи."
  },
  "20": {
    "title": "Партия мемов № 3",
    "text": "Узнаёшь кого-нибудь?",
    "videos": [
      {
        "src": "media/edited/21983135730239.mp4",
        "caption": "Почему Человек-паук опаздывает на работу"
      },
      {
        "src": "media/edited/21983133960767.mp4",
        "caption": "Когда начальник спрашивает, откуда взялись цифры в отчёте"
      }
    ]
  },
  "21": {
    "title": "Грушевые слойки и загадка про фитили",
    "text": "Разрежьте 250 г слоёного теста на четыре прямоугольника. Слегка надрежьте рамку по краям, не прорезая тесто насквозь. В середину выложите тонкие ломтики груши, посыпьте корицей и коричневым сахаром. Выпекайте при 200 °C 18–22 минуты, до золотистых краёв. Пока слойки тёплые, смажьте груши тонким слоем апельсинового джема.\n\n**Загадка.** Есть два фитиля. Каждый сгорает ровно за час, если поджечь его с одного конца, но горят они неравномерно. Как с их помощью отмерить 45 минут? Достаточно решить в уме."
  },
  "22": {
    "title": "Таймс-сквер и новогодний шифр",
    "text": "В Нью-Йорке время до полуночи однажды начали отсчитывать с помощью шара. Первый новогодний шар на Таймс-сквер опустили в ночь на 1 января 1908 года. Он был сделан из железа и дерева и освещался электрическими лампочками. Сама идея старше праздника: опускающиеся шары уже использовали как видимый сигнал точного времени.\n\n**Новогодний шифр.** Решите систему уравнений и найдите x, y и z.\n\nlog₂(x + 10) + log₂ 4 = 7\nx + y = 34\nx + y + z = 2060"
  },
  "23": {
    "title": "Партия мемов № 4",
    "text": "Скоро Тайный Санта. Пора потренировать удивлённое лицо!",
    "videos": [
      {
        "src": "media/edited/21983181802047.mp4",
        "caption": "Как изобразить радость от подарка Тайного Санты"
      },
      {
        "src": "media/edited/21983133370943.mp4",
        "caption": "Тот самый важный звонок в пятницу"
      }
    ]
  },
  "24": {
    "title": "Кто на фото? № 4",
    "text": "Последний раунд. Вспомните, кто из команды мог бы и сейчас повторить это выражение лица."
  },
  "25": {
    "title": "В Дании в Новый год запрыгивают",
    "text": "В Дании перед полуночью подают шампанское и крансекаге — традиционную миндальную выпечку. За наступлением Нового года следят по часам на башне копенгагенской ратуши.\n\nНа последнем ударе некоторые датчане спрыгивают со стула или дивана. Так они буквально «прыгают в Новый год». А потом многие выходят на улицу смотреть фейерверки.",
    "videos": [
      {
        "src": "media/edited/22006241102399.mp4",
        "caption": "Кролик с оленьими рожками у ёлки"
      }
    ]
  },
  "26": {
    "title": "Кино для уютного длинного вечера",
    "text": "- **«Отпуск по обмену»** — два дома, две истории и английский коттедж, в котором хочется провести выходные.\n- **«Интуиция»** — зимний Нью-Йорк и романтическая история, которая начинается с пары перчаток.\n- **«Семьянин» (2000)** ⭐ — герой Николаса Кейджа просыпается в жизни, которую мог бы прожить, если бы однажды сделал другой выбор."
  },
  "27": {
    "title": "Угадайте фильм по трём подсказкам",
    "text": "**А.** Ночной поезд, горячий шоколад, бубенчик.  \n**Б.** Гостиница, Нью-Йорк, мальчик без родителей.  \n**В.** Две женщины, обмен домами, заснеженный английский коттедж.\n\nПолучилось назвать все три?",
    "videos": [
      {
        "src": "media/edited/21983137040959.mp4",
        "caption": "Пёс в очках и светящихся рожках едет на красных санках"
      }
    ]
  },
  "28": {
    "title": "Два рецепта с апельсином",
    "text": "**Клюквенно-апельсиновый соус.** Для праздничного стола попробуйте клюквенный соус с апельсином и розмарином. Смешайте 200 г клюквы, сок одного апельсина и 2–3 ст. л. сахара. Добавьте маленькую веточку розмарина и варите на слабом огне 8–12 минут, пока ягоды не полопаются. Выньте розмарин, слегка разомните ягоды и остудите. Подайте к запечённому сыру, индейке или тостам.\n\n**Апельсиновый сахар.** Если сегодня открываете мандарины или апельсины, попробуйте сделать сахарный ободок на бокале. Перетрите цедру одного хорошо вымытого апельсина с 4 ст. л. сахара и щепоткой корицы. Проведите долькой апельсина по краю бокала и окуните его в смесь. Остаток можно сразу использовать для какао или сырников."
  },
  "29": {
    "title": "Первый гость в Шотландии",
    "text": "В Шотландии есть традиция *first-footing*. Важно, кто первым переступит порог после полуночи. Среди символических подарков, которые мог принести первый гость, был кусочек угля — пожелание тепла в доме."
  },
  "30": {
    "title": "Три фильма на последние вечера года",
    "text": "- **«Карнавальная ночь»** — сотрудники спасают новогодний концерт от начальника, который намерен сделать всё по регламенту.\n- **«Рождественская история Маппетов»** — Диккенс, песни и Майкл Кейн, который играет Скруджа так серьёзно, будто вокруг него совсем не Маппеты.\n- **«Пока ты спал»** — зимняя романтическая комедия с большим семейным застольем и неловкостью, от которой становится только теплее."
  },
  "31": {
    "title": "Последняя дверца",
    "text": "Команда, с наступающим! Спасибо за то, что подхватывали задачи, выручали друг друга и присылали смешное ровно в тот момент, когда оно было нужно. Пусть в новом году будет побольше дней, после которых хочется сказать: «Вот это было хорошо».\n\nА сегодня можно закрыть ноутбук, налить что-нибудь вкусное и выдохнуть. Увидимся в январе! 🎄",
    "videos": [
      {
        "src": "media/edited/21983137761855.mp4",
        "caption": "Кот за праздничным столом"
      }
    ]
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
const tearDoorLink = document.getElementById("tearDoorLink");
const tearPad = document.getElementById("tearPad");
const dayDialog = document.getElementById("dayDialog");
const dialogContent = document.getElementById("dialogContent");
dayDialog.querySelector(".dialog-close").addEventListener("click", () => dayDialog.close());
dayDialog.addEventListener("click", (event) => {
  if (event.target === dayDialog) dayDialog.close();
});

dayDialog.addEventListener("close", () => {
  if (!dayDialog.open) dialogContent.querySelectorAll("video").forEach(video => video.pause());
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
  return Math.min(getCalendarDay(), TOTAL_DAYS);
}

const moscowCalendarDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Moscow", year: "numeric", month: "numeric", day: "numeric"
});

function getCalendarDay(now = new Date()) {
  const { year, month, day } = Object.fromEntries(
    moscowCalendarDate.formatToParts(now).map(({ type, value }) => [type, Number(value)])
  );
  if (year > TARGET_YEAR || (year === TARGET_YEAR && month > TARGET_MONTH)) {
    return TOTAL_DAYS + 1;
  }
  return year === TARGET_YEAR && month === TARGET_MONTH ? day : 0;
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

function canTearSheet(day) {
  return day > 0 && day <= TOTAL_DAYS && !tornDays.has(day - 1);
}

function renderTearCalendar(calendarDay = getCalendarDay()) {
  if (tearing) return;
  const canTear = canTearSheet(calendarDay);
  const today = Math.min(calendarDay, TOTAL_DAYS);
  const visibleDay = canTear ? today - 1 : today;
  const visibleDate = new Date(TARGET_YEAR, TARGET_MONTH - 1, visibleDay);
  tearPad.classList.toggle("has-tear-traces", visibleDay > 0);
  tearMonthLabel.textContent = MONTH_NAMES[visibleDate.getMonth() + 1];
  tearDayNumber.textContent = String(visibleDate.getDate());
  tearWeekdayLabel.textContent = getWeekdayForDay(visibleDay);
  tearSheet.classList.toggle("is-final-sheet", !canTear);
  tearSheet.setAttribute("aria-disabled", String(today === 0));
  tearSheet.setAttribute("aria-label", !today
    ? "30 ноября. Первый листок можно оторвать 1 декабря"
    : canTear ? "Потяните вниз или нажмите, чтобы оторвать лист"
      : today + " декабря. Перейти к дверце № " + today);
  tearHint.hidden = today > 0 && !canTear;
  tearHint.textContent = today ? "Потяните лист вниз или нажмите на него" : "Первый листок можно оторвать 1 декабря";
  tearDoorLink.hidden = !today || canTear;
  tearDoorLink.href = "#day-" + today;
  tearDoorLink.textContent = "Открой дверцу № " + today;
}

function completeTearSheet() {
  const today = getCalendarDay();
  if (tearing || openingDoor || !canTearSheet(today)) return;

  tearing = true;
  const nextSheet = document.createElement("div");
  nextSheet.className = "tear-next-sheet";
  nextSheet.setAttribute("aria-hidden", "true");
  const nextBody = tearSheet.querySelector(".tear-body").cloneNode(true);
  nextBody.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
  nextBody.querySelector(".tear-day").textContent = String(today);
  nextBody.querySelector(".tear-weekday").textContent = getWeekdayForDay(today);
  nextSheet.appendChild(nextBody);
  tearPad.style.setProperty("--binding-height", tearSheet.offsetTop + "px");
  tearSheet.before(nextSheet);
  tearSheet.style.setProperty("--pull-transform", tearSheet.style.transform || "translateY(0)");
  resetPull();
  tearSheet.classList.add("torn-away");
  tearPad.classList.add("has-tear-traces");

  rememberDay(tornDays, TEAR_KEY, today - 1);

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
  if (tearing || openingDoor || !canTearSheet(getCalendarDay())) return;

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
  const today = getCalendarDay();
  if (canTearSheet(today)) completeTearSheet();
  else if (today > 0) scrollToDoor(Math.min(today, TOTAL_DAYS));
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

function appendPreviewText(container, copy) {
  function addInline(paragraph, text) {
    const tokens = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
    let offset = 0;
    for (const match of text.matchAll(tokens)) {
      paragraph.appendChild(document.createTextNode(text.slice(offset, match.index)));
      const inline = document.createElement(match[2] ? "a" : match[3] ? "strong" : "em");
      inline.textContent = match[1] || match[3] || match[4];
      if (match[2]) {
        inline.href = match[2];
        inline.target = "_blank";
        inline.rel = "noopener noreferrer";
      }
      paragraph.appendChild(inline);
      offset = match.index + match[0].length;
    }
    paragraph.appendChild(document.createTextNode(text.slice(offset)));
  }
  for (const block of copy.split(/\n\s*\n/)) {
    const lines = block.split("\n");
    if (lines.every(line => /^(-|\d+\.) /.test(line))) {
      const list = document.createElement(lines[0].startsWith("- ") ? "ul" : "ol");
      for (const line of lines) {
        const item = document.createElement("li");
        addInline(item, line.replace(/^(-|\d+\.) /, ""));
        list.appendChild(item);
      }
      container.appendChild(list);
    } else {
      const paragraph = document.createElement("p");
      lines.forEach((line, index) => {
        if (index) paragraph.appendChild(document.createElement("br"));
        addInline(paragraph, line.trim());
      });
      container.appendChild(paragraph);
    }
  }
}

const CARD_PICTURES = {
  "2": {
    "src": "images/review-day-2.webp",
    "alt": "Кот в мандариновой шапочке",
    "width": 640,
    "height": 853,
    "ratio": "4 / 5",
    "position": "50% 68%"
  },
  "3": {
    "src": "images/review-day-3.webp",
    "alt": "Детская фотография коллеги с бантом",
    "width": 960,
    "height": 1280,
    "ratio": "5 / 6",
    "position": "50% 20%"
  },
  "4": {
    "src": "images/review-day-4.webp",
    "alt": "Новогоднее чучело в Эквадоре",
    "width": 800,
    "height": 600,
    "caption": "Ты в конце 2026"
  },
  "5": {
    "src": "images/day-5.webp",
    "alt": "Кадр из фильма «Клаус»",
    "caption": "Кадр из фильма «Клаус»",
    "source": "https://outnow.ch/en/Movies/2019/Klaus/Images/008",
    "credit": "© Netflix",
    "width": 1000,
    "height": 541
  },
  "8": {
    "src": "images/review-day-8.webp",
    "alt": "Глинтвейн с апельсином и пряностями",
    "width": 736,
    "height": 981
  },
  "9": {
    "src": "images/review-day-9.webp",
    "alt": "Колокол японского храма",
    "width": 1000,
    "height": 667
  },
  "10": {
    "src": "images/review-day-10.webp",
    "alt": "Детская фотография коллеги у ёлки",
    "width": 907,
    "height": 1280
  },
  "12": {
    "src": "images/day-12.webp",
    "alt": "Кадр из фильма «Рождественские хроники»",
    "caption": "Кадр из фильма «Рождественские хроники»",
    "source": "https://www.netflix.com/tudum/articles/christmas-movies-on-netflix#the-christmas-chronicles",
    "credit": "© Netflix",
    "width": 1000,
    "height": 563
  },
  "14": {
    "src": "images/review-day-14.webp",
    "alt": "Печёные яблоки с корицей",
    "width": 736,
    "height": 1349,
    "ratio": "4 / 5",
    "position": "50% 58%"
  },
  "17": {
    "src": "images/review-day-17.webp",
    "alt": "Детская фотография коллеги в зимней шапке",
    "width": 340,
    "height": 604,
    "ratio": "4 / 5",
    "position": "50% 67%"
  },
  "18": {
    "src": "images/review-day-18.webp",
    "alt": "Котёнок с лапками на картофелине",
    "width": 736,
    "height": 722
  },
  "19": {
    "src": "images/day-19.webp",
    "alt": "Кадр из фильма «Гринч» (2018)",
    "caption": "Кадр из фильма «Гринч» (2018)",
    "source": "https://outnow.ch/en/Movies/2018/Grinch/Images/027",
    "credit": "© Universal Pictures",
    "width": 1000,
    "height": 415
  },
  "21": {
    "src": "images/review-day-21.webp",
    "alt": "Спелые груши",
    "width": 564,
    "height": 1002,
    "ratio": "4 / 5",
    "position": "50% 53%"
  },
  "22": {
    "src": "images/review-day-22.webp",
    "alt": "Новогодний шар на Таймс-сквер",
    "width": 738,
    "height": 415
  },
  "24": {
    "src": "images/review-day-24.webp",
    "alt": "Чёрно-белая детская фотография коллеги у ёлки",
    "width": 873,
    "height": 1280
  },
  "26": {
    "src": "images/review-day-26.webp",
    "alt": "Николас Кейдж и Теа Леони в фильме «Семьянин»",
    "width": 600,
    "height": 900,
    "ratio": "4 / 5",
    "position": "50% 15%"
  },
  "28": {
    "src": "images/review-day-28.webp",
    "alt": "Рисунок двух котят среди апельсинов",
    "width": 736,
    "height": 977,
    "ratio": "5 / 6",
    "position": "50% 54%"
  },
  "29": {
    "src": "images/review-day-29.webp",
    "alt": "Гость с корзиной подарков и кусочком угля",
    "width": 678,
    "height": 452,
    "ratio": "5 / 4",
    "position": "50% 48%"
  },
  "30": {
    "src": "images/day-30.webp",
    "alt": "Кадр из фильма «Рождественская история Маппетов»",
    "caption": "Кадр из фильма «Рождественская история Маппетов»",
    "source": "https://press.disneyplus.com/disney-plus/the-muppet-christmas-carol/images",
    "credit": "© The Muppets Studio",
    "width": 1000,
    "height": 562,
    "compact": true
  }
};

function buildCardPicture(picture) {
  const figure = document.createElement("figure");
  figure.className = "calendar-card-picture";
  const image = document.createElement("img");
  image.src = picture.src;
  image.alt = picture.alt;
  image.width = picture.width;
  image.height = picture.height;
  image.decoding = "async";
  if (picture.ratio) {
    figure.classList.add("calendar-card-picture--cropped");
    figure.style.setProperty("--picture-ratio", picture.ratio);
    figure.style.setProperty("--picture-position", picture.position);
  }
  if (picture.compact) figure.classList.add("calendar-card-picture--compact");
  figure.appendChild(image);
  if (picture.caption && !picture.source) {
    const caption = document.createElement("figcaption");
    caption.textContent = picture.caption;
    figure.appendChild(caption);
  }
  return figure;
}

const sidePictures = new Set([2, 8, 14, 21, 26, 28]);
const sideVideos = new Set([11, 15, 25, 27, 31]);
const challengeDays = new Set([2, 3, 10, 11, 14, 17, 21, 22, 24, 27]);

function buildInlineCardElement(day, entry) {
  const card = document.createElement("div");
  card.className = "day-card";
  if (day === 1) card.classList.add("day-card--side-video");
  if (sideVideos.has(day) || sidePictures.has(day)) card.classList.add("day-card--side-media");

  const header = document.createElement("div");
  header.className = "w-card-header";
  const date = document.createElement("time");
  date.className = "w-card-day";
  date.dateTime = TARGET_YEAR + "-12-" + String(day).padStart(2, "0");
  date.textContent = day + " декабря";
  header.appendChild(date);

  const title = document.createElement("h2");
  title.id = "dialogTitle";
  title.className = "w-card-title";
  title.textContent = entry.title;
  const body = document.createElement("div");
  body.className = "w-card-body";
  appendPreviewText(body, entry.text);
  if (challengeDays.has(day)) {
    const rule = document.createElement("p");
    rule.className = "w-card-challenge";
    const reward = day === 2 ? "Первый балл" : "Приз";
    rule.textContent = reward + " получит тот, кто первым напишет правильный ответ в обсуждении к моему сообщению в чате до 12:00.";
    body.appendChild(rule);
  }
  card.append(header, title);

  const picture = CARD_PICTURES[day];
  if (picture && !sidePictures.has(day)) card.appendChild(buildCardPicture(picture));
  card.appendChild(body);
  if (picture && sidePictures.has(day)) card.appendChild(buildCardPicture(picture));

  if (entry.videos) {
    const collection = document.createElement("div");
    collection.className = "preview-videos";
    for (const item of entry.videos) {
      const video = document.createElement("video");
      video.className = day === 1 ? "w-card-video" : "preview-video";
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.src = item.src;
      video.setAttribute("aria-label", item.caption);
      if (day === 31) {
        video.classList.add("preview-video--finale");
        video.poster = "images/finale-cat.jpg";
      }
      if (day === 1) card.appendChild(video);
      else collection.appendChild(video);
    }
    if (day !== 1) card.appendChild(collection);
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
    unit.id = "day-" + day;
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

let displayedCalendarDay;

function updateCountdown() {
  const now = new Date();
  const calendarDay = getCalendarDay(now);
  if (calendarDay !== displayedCalendarDay) {
    displayedCalendarDay = calendarDay;
    suppressClick = false;
    if (isDraggingSheet) resetPull();
    renderGrid();
    renderTearCalendar(calendarDay);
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

function scrollToDoor(day) {
  const unit = document.getElementById("day-" + day);
  if (!unit) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  unit.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  const door = unit.querySelector(".window-door");
  if (!door.disabled) door.focus({ preventScroll: true });
}

tearDoorLink.addEventListener("click", (event) => {
  event.preventDefault();
  scrollToDoor(Math.min(getCalendarDay(), TOTAL_DAYS));
});

buildLushPineNeedles();
hangPineOrnaments();
createSnowflakes();
updateCountdown();
setInterval(updateCountdown, 1000);











