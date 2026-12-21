'use strict';
/* Процесс тренировки: три варианта дизайна, цепочки экранов «Техника», «История», «Подходы».
   Все тексты и цифры в объекте T — только с экранов клиента в Figma (Physical Tracker, «Процесс тренировки»). */

const T = {
  title: 'Тренировка',
  ex: 'Ягодичный мост', target: 'Целевые мышцы', setsBadge: '6 подходов', replace: 'Заменить упражнение',
  tabs: ['Подходы', 'История', 'Техника'],
  // Техника
  caption: 'Лягте на скамью и возьмите гантели в руки.',
  back: 'Назад', next: 'Дальше', vtime: '0:00 / 0:10',
  fsTitle: 'Тяга верхнего блока', fsCur: '0:10', fsDur: '1:20',
  replTitle: 'Заменить упражнение', replBtn: 'Заменить', replTag: 'Исходное',
  repl: ['Ягодичный мост', 'Ягодичный мост в тренажёре', 'Мост на одной ноге с гантелью', 'Отведение бедра в кроссовере'],
  // История
  periods: ['Неделя', 'Месяц', 'Все время'],
  tonnage: 'Тоннаж за тренировку', total: '400', kg: 'кг', deltaW: '+33% к прошлой', deltaM: '+33% к прошлому',
  daysW: ['07.06.', '08.06.', '09.06.', '10.06.', '11.06.', '12.06.', '13.06.'],
  daysM: ['1 нед', '2 нед', '3 нед', 'сейчас'],
  stats: [['Подходов всего', '48', ''], ['Повторений', '462', ''], ['Средний вес', '15,3', 'кг'], ['Лучший подход', '17,5×8', '']],
  per: 'за неделю',
  cycleLabel: 'Цикл нагрузки',
  cycles: { std: 'Стандартная неделя', strong: 'Усиленная неделя', multi: 'Многоповторная неделя', pms: 'ПМС' },
  warm: 'Подводящие подходы', work: 'Рабочие подходы', date: '30 мая', noData: 'Нет данных',
  sum: [['275 кг', 'общий вес'], ['17 кг', '1ПМ (расчёт)']],
  // Подходы
  muscles: 'Работа мышц в подходах',
  mus: [['Ягодицы', 60, '#F28C00'], ['Задняя поверхность бедра', 18, '#3DDBB0'], ['Кор', 10, '#F0626E'], ['Поясница', 7, '#F4C04E']],
  w: '15', r: '10', unitW: 'кг', unitR: 'раз',
  timer: '00:08', finish: 'Завершить', stop: 'Стоп', cont: 'Продолжить',
  winA: 'Динозавр', winB: 'повержен', winText: 'Ты подняла 15 кг и официально стала угрозой Юрского периода',
  share: 'Поделиться', nextSet: 'К следующему подходу',
  // RIR
  R: {
    label: 'Повторений в запасе (RIR)', what: 'Что такое RIR?', opts: ['0', '1', '2', '3', '4+'],
    weight: 'Вес', reps: 'Повторения', start: 'Начать подход', save: 'Сохранить', setTime: 'Время подхода', t42: '00:42', t48: '00:48',
    warmN: 'Подводящий подход', workN: 'Рабочий подход', x: '15 кг × 10', reps10: '10 раз',
    hint2: 'Около отказа — идеальная зона роста', err: 'Отметь, сколько повторений осталось до отказа',
    toastT: 'Подход 1 сохранён', toastS: '15 кг × 10 · RIR 2 — около отказа, идеально',
    sheetT: 'Что такое RIR?', sheetP: 'RIR (Reps in Reserve) — сколько ещё повторений ты могла бы сделать в конце подхода. По нему мы понимаем, насколько близко к отказу ты работаешь.',
    sheetO: [['0 повторений', 'Больше не могу ни одного — отказ', '0', 'f'], ['1 повторение', 'Могу ещё 1 — около отказа', '1', 'n'], ['2 повторения', 'Могу ещё 2 — около отказа', '2', 'n'], ['3 повторения', 'Могу ещё 3 — далеко от отказа', '3', 'd'], ['4+ повторений', 'Могу ещё 4 и больше — далеко', '4+', 'd']],
    sheetTip: 'Цель — 1–2 повторения до отказа. В отказ работай только в последнем подходе.', ok: 'Понятно',
    win: { n: ['2', 'Около отказа — идеальная зона роста'], f: ['0', 'Мощно! Но в отказ лучше только в последнем подходе'], d: ['4+', 'Можно было добавить — следующий подход ближе к отказу'] },
    zones: [['Отказ · RIR 0', 'f'], ['Около отказа · RIR 1–2', 'n'], ['Далеко · RIR 3–4+', 'd']],
    close: 'Близость к отказу', perW: 'за неделю', perM: 'за месяц', perT: 'за тренировку', load: 'Оценка нагрузки',
    noRir: 'Отмечай RIR после каждого подхода — здесь появится анализ: сколько подходов в отказ, около отказа и далеко от него',
    statsM: [['Подходов всего', '186', ''], ['Повторений', '1 840', ''], ['Средний вес', '15,3', 'кг'], ['Лучший подход', '17,5×8', '']],
    weeks4: ['1 нед', '2 нед', '3 нед', '4 нед'],
    // столбики «Близость к отказу»: доли отказ / далеко / около отказа (сверху вниз), 0 — день без тренировки
    hist: {
      work: { score: '9/10', z: 'n', title: 'Отличная неделя!', text: '77% подходов — около отказа, а в отказ только последние. Это лучшая зона для роста ягодиц.', tip: 'Так и продолжай. На следующей неделе можно добавить 1–2 кг.', counts: ['5 подходов · 10%', '37 подходов · 77%', '6 подходов · 13%'], bars: [[1.5, 1, 7.5], 0, [1, 1, 8], 0, [1, 1, 8], 0, [1, 1.5, 7.5]] },
      far: { score: '6/10', z: 'd', title: '1/3 работы не выполнена', text: '16 из 48 подходов далеко от отказа — так ты будешь долго растить ягодицы.', tip: 'Сфокусируйся на работе около отказа: заканчивай подход, когда остаётся 1–2 повторения.', counts: ['4 подхода · 8%', '28 подходов · 58%', '16 подходов · 33%'], bars: [[0.6, 4, 5.4], 0, [0.6, 3.4, 6], 0, [0.6, 2.6, 6.8], 0, [0.6, 3.4, 6]] },
      fail: { score: '5/10', z: 'f', title: 'Почти все подходы в отказ', text: 'Это, конечно, здорово, рост будет. Но твоя нервная система скоро откажет.', tip: 'Работай в отказ только в последнем подходе. В остальных хватит 1–2 повторений до отказа.', counts: ['34 подхода · 71%', '12 подходов · 25%', '2 подхода · 4%'], bars: [[7.4, 0, 2.6], 0, [6.4, 0.8, 2.8], 0, [7.2, 0, 2.8], 0, [6.6, 0.8, 2.6]] },
      month: { score: '9/10', z: 'n', title: 'Отличный месяц!', text: '77% подходов — около отказа, а в отказ только последние. Это лучшая зона для роста ягодиц.', tip: 'Так и продолжай. В следующем месяце можно постепенно добавлять вес.', counts: ['22 подхода · 12%', '144 подхода · 77%', '20 подходов · 11%'], bars: [[1.2, 0.8, 8], [0.6, 0.8, 8.6], [1.2, 1.4, 7.4], [0.6, 0.6, 6.2]] }
    },
    sumTitle: 'Итоги тренировки',
    sumStats: [['Упражнений', '4'], ['Подходов', '16'], ['Повторений', '188'], ['Тоннаж', '2 450 кг']],
    sum: {
      ok: { t: 'Сегодня ты молодец, всё сделала!', s: 'Отличная тренировка: почти все подходы около отказа', counts: ['2 подхода', '12 подходов', '2 подхода'], bar: [2, 12, 2], score: '9/10', z: 'n', title: 'Идеальная нагрузка', text: 'В отказ — только последние подходы, остальные за 1–2 повторения до него. Так ягодицы растут быстрее всего.', tags: [['RIR 1–2', 'n'], ['RIR 1–2', 'n'], ['RIR 1–2', 'n'], ['RIR 1–2', 'n']] },
      far: { t: 'Треть работы не выполнена', s: 'Тренировка засчитана, но можно было сильнее', counts: ['1 подход', '9 подходов', '6 подходов'], bar: [1, 9, 6], score: '6/10', z: 'd', title: 'Много подходов далеко от отказа', text: '6 из 16 подходов — с запасом 3+ повторения. Так ты будешь долго растить ягодицы. Сфокусируйся на работе около отказа.', tags: [['RIR 1–2', 'n'], ['RIR 1–2', 'n'], ['RIR 3+', 'd'], ['RIR 3+', 'd']] },
      fail: { t: 'Мощно, но это перебор', s: 'Почти все подходы — до полного отказа', counts: ['12 подходов', '3 подхода', '1 подход'], bar: [12, 3, 1], score: '5/10', z: 'f', title: 'Нервная система скоро откажет', text: 'Рост будет, но так ты быстро перегоришь. Работай в отказ только в последнем подходе, в остальных хватит 1–2 повторений до отказа.', tags: [['RIR 0', 'f'], ['RIR 0', 'f'], ['RIR 0', 'f'], ['RIR 0', 'f']] }
    },
    exHead: 'Упражнения', done: 'Готово',
    exList: [['Ягодичный мост', '4 подхода · 40 раз · 60 кг'], ['Румынская тяга', '4 подхода · 40 раз · 40 кг'], ['Выпады назад', '4 подхода · 48 раз · 12 кг'], ['Отведение бедра', '4 подхода · 60 раз · 25 кг']]
  }
};

const VARS = [
  { id: 'a', name: 'Плитки', desc: 'Каждый блок на своей подложке и в своем цвете: подводящие подходы голубые, рабочие оранжевые, выполненные зеленые. У каждой плитки статистики свой акцент. Фото упражнения — шапкой карточки.' },
  { id: 'b', name: 'Фото на весь верх', desc: 'Фото упражнения на весь верх экрана, разделы заезжают на него листом. Крупные цифры, график и видео на всю ширину, подходы — списком без лишних рамок.' },
  { id: 'c', name: 'Панель снизу', desc: 'Упражнение — компактной карточкой с фото слева, вкладки с иконками. Видео высокое, подсказка прямо на видео, кнопки «Назад» и «Дальше» и таймер подхода — в панели внизу экрана, всегда под пальцем. График столбиками, статистика листается карточками, подходы — таблицей.' },
  { id: 'd', name: 'Лента', desc: 'Название упражнения крупно, фото кружком с числом подходов. Подходы — лентой: номера соединены линией, пройденное отмечается зеленым. Мышцы — по обе стороны фигуры, статистика — списком, история подходов — тоже лентой. Под видео подсказка между круглыми кнопками «Назад» и «Дальше».' },
  { id: 'e', name: 'Бенто', desc: 'Каждый экран собран мозаикой из плиток разного размера. Фото упражнения — высокой плиткой, рядом название и замена. Статистика — плитками разной величины, подводящие и рабочие подходы в истории — двумя плитками рядом. «Назад» и «Дальше» — большими плитками под видео, мышцы — плитками вокруг фигуры.' },
];

/* ---------- иконки ---------- */
const sv = (p, cls = 'ic', vb = '0 0 24 24') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${p}</svg>`;
const I = {
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  sync: sv('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15"/><path d="M4 20v-5h5"/>'),
  chev2: sv('<path d="M6 6l6 6-6 6"/><path d="M12 6l6 6-6 6"/>'),
  cr: sv('<circle cx="12" cy="12" r="9"/><path d="M11 8.5l3.5 3.5-3.5 3.5"/>'),
  cl: sv('<circle cx="12" cy="12" r="9"/><path d="M13 8.5L9.5 12l3.5 3.5"/>'),
  arrR: sv('<path d="M9 6l6 6-6 6"/>'),
  flame: sv('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.4 3.9-8.3.5 1.9 1.6 3 2.7 3.6.2-2.4 1.2-4.7 3.2-6.6.2 3.3 3.2 5.6 3.2 10.1 0 4-2.7 7.4-6.5 7.4z"/><path d="M12 21c-1.7 0-2.9-1.2-2.9-2.9 0-1.9 1.6-2.8 2.2-4.4 1.5 1 3.6 2.4 3.6 4.4 0 1.7-1.2 2.9-2.9 2.9z"/>'),
  play: sv('<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>'),
  pause: sv('<rect x="7" y="5" width="3.4" height="14" rx="1.2" fill="currentColor"/><rect x="13.6" y="5" width="3.4" height="14" rx="1.2" fill="currentColor"/>'),
  rw: sv('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4.5v3.8h3.8"/>'),
  ff: sv('<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M20 4.5v3.8h-3.8"/>'),
  vol: sv('<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5"/><path d="M18 7a7.5 7.5 0 0 1 0 10"/>'),
  full: sv('<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>'),
  pip: sv('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><rect x="12" y="12" width="6" height="5" rx="1.2" fill="currentColor"/><path d="M7 8l4 4M11 8.5V12H7.5"/>'),
  min: sv('<path d="M4 9h5V4"/><path d="M20 9h-5V4"/><path d="M4 15h5v5"/><path d="M20 15h-5v5"/>'),
  repeat: sv('<path d="M5 11V9a3 3 0 0 1 3-3h11l-3-3"/><path d="M19 13v2a3 3 0 0 1-3 3H5l3 3"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  stop: sv('<rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="currentColor"/>'),
  share: sv('<path d="M12 15V4"/><path d="M7.5 8.5L12 4l4.5 4.5"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>'),
  tabSets: sv('<rect x="3" y="9" width="3" height="6" rx="1"/><rect x="18" y="9" width="3" height="6" rx="1"/><rect x="6" y="7" width="3" height="10" rx="1"/><rect x="15" y="7" width="3" height="10" rx="1"/><path d="M9 12h6"/>'),
  tabHist: sv('<path d="M4 4v16h16"/><path d="M8 15l3.5-4 3 2.5L19 8"/>'),
  tabTech: sv('<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>'),
  chevD: sv('<path d="M6 9.5l6 6 6-6"/>'),
  chevU: sv('<path d="M6 14.5l6-6 6 6"/>'),
  clock: sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  dn2: sv('<path d="M7 7l5 5 5-5"/><path d="M7 12.5l5 5 5-5"/>'),
  // статистика
  sets: sv('<rect x="3" y="9" width="3" height="6" rx="1"/><rect x="18" y="9" width="3" height="6" rx="1"/><rect x="6" y="7" width="3" height="10" rx="1"/><rect x="15" y="7" width="3" height="10" rx="1"/><path d="M9 12h6"/>'),
  reps: sv('<circle cx="14" cy="4.5" r="2"/><path d="M8 21l2.5-5 3 2.5V22"/><path d="M6.5 11.5L9 8.5l4 1 2.5 3.5 3 .5"/><path d="M13 9.5l-2.5 6.5"/>'),
  scale: sv('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0"/><path d="M12 9.5l1-1.5"/>'),
  best: sv('<path d="M4 7v4M7 5.5v7M7 9h10M17 5.5v7M20 7v4"/><path d="M9 21l1.8-4.5 2.4 1.8V22M10.5 13.5l1.5 2 3 .6"/>'),
  // циклы нагрузки
  cStd: sv('<rect x="2.5" y="9" width="3" height="6" rx="1"/><rect x="18.5" y="9" width="3" height="6" rx="1"/><rect x="5.5" y="7" width="3" height="10" rx="1.2"/><rect x="15.5" y="7" width="3" height="10" rx="1.2"/><path d="M8.5 12h7"/>'),
  cStrong: sv('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.4 3.9-8.3.5 1.9 1.6 3 2.7 3.6.2-2.4 1.2-4.7 3.2-6.6.2 3.3 3.2 5.6 3.2 10.1 0 4-2.7 7.4-6.5 7.4z"/>'),
  cMulti: sv('<path d="M4 6.5h5M4 4.5v4M9 4.5v4"/><path d="M15 15.5h5M15 13.5v4M20 13.5v4"/><path d="M7 11.5l10 0M7 9.5v4M17 9.5v4" transform="rotate(-35 12 11.5)"/>'),
  cPms: sv('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>'),
  sig: '<svg class="sb-i" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg>',
  wifi: '<svg class="sb-i" viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5l2.3-2.6a3.3 3.3 0 0 0-4.6 0z"/><path d="M8 4.6c2 0 3.8.8 5.1 2.1l1.4-1.6A9.3 9.3 0 0 0 8 2.5 9.3 9.3 0 0 0 1.5 5.1l1.4 1.6A7.3 7.3 0 0 1 8 4.6z"/></svg>',
  bat: '<svg class="sb-b" viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/><path d="M25 4.5v4c.8-.3 1.5-1 1.5-2s-.7-1.7-1.5-2z" opacity=".5"/></svg>'
};
const CYC = { std: ['cStd', 'cyc-standard'], strong: ['cStrong', 'cyc-strong'], multi: ['cMulti', 'cyc-multi'], pms: ['cPms', 'cyc-pms'] };

/* ---------- общие куски ---------- */
const sbar = () => `<div class="sbar"><b>9:41</b><span>${I.sig}${I.wifi}${I.bat}</span></div>`;
const nav = (right, title) => `<div class="nav"><span class="ib">${I.back}</span><b>${title || T.title}</b><span class="ib${right ? '' : ' ghost'}">${right ? I.sync : ''}</span></div>`;
const badge = () => `<span class="badge">${I.flame}${T.setsBadge}</span>`;
const replBtn = () => `<button class="repl" type="button"><span>${T.replace}</span>${I.chev2}</button>`;
const tabs = (on) => `<div class="tabs">${T.tabs.map((t, i) => `<button type="button" class="${i === on ? 'on' : ''}">${t}</button>`).join('')}</div>`;

function exCard(v) {
  return `<div class="exc"><div class="exc-ph"></div><div class="exc-b"><div class="exc-row"><div><h2>${T.ex}</h2><p>${T.target}</p></div>${badge()}</div>${replBtn()}</div></div>`;
}

// верх экрана + раздел. У варианта B фото на весь верх, раздел — листом поверх
const tabsIc = (on) => `<div class="tabs tabs-ic">${T.tabs.map((t, i) => `<button type="button" class="${i === on ? 'on' : ''}">${[I.tabSets, I.tabHist, I.tabTech][i]}<span>${t}</span></button>`).join('')}</div>`;
function screen(v, tab, body, o = {}) {
  if (v === 'c') {
    return `${nav(o.right)}<div class="exm"><div class="exm-top"><span class="exm-ph"></span><div class="exm-t"><h2>${T.ex}</h2><p>${T.target}</p>${badge()}</div></div>${replBtn()}</div>${tabsIc(tab)}${body}`;
  }
  if (v === 'd') {
    const [n, w] = T.setsBadge.split(' ');
    return `${nav(o.right)}<div class="exd"><div class="exd-t"><h2>${T.ex}</h2><p>${T.target}</p>${replBtn()}</div><div class="exd-ph"><span class="exd-n">${I.flame}<b class="num">${n}</b><small>${w}</small></span></div></div>${tabs(tab)}${body}`;
  }
  if (v === 'e') {
    return `${nav(o.right)}<div class="bento bx-top"><div class="t t-ph">${badge()}</div><div class="t t-name"><h2>${T.ex}</h2><p>${T.target}</p></div><button type="button" class="t t-repl"><i class="t-ic">${I.chev2}</i><span>${T.replace}</span></button></div>${tabs(tab)}${body}`;
  }
  if (v === 'b') {
    return `<div class="hero"><div class="hero-ph"></div><div class="hero-nav">${nav(o.right)}</div><div class="hero-b">${badge()}<h2>${T.ex}</h2><p>${T.target}</p>${replBtn()}</div></div><div class="sheet">${tabs(tab)}${body}</div>`;
  }
  return `${nav(o.right)}${exCard(v)}${tabs(tab)}${body}`;
}
const phone = (v, inner, over = '', cls = '', focus = '') => `<div class="ph v${v}${cls ? ' ' + cls : ''}"${focus ? ` data-focus="${focus}"` : ''}>${sbar()}<div class="scr">${inner}</div>${over}<i class="home"></i></div>`;

/* ---------- Техника ---------- */
function video(v) {
  return `<div class="vid"><div class="vid-ph"></div><span class="vid-fs">${I.pip}</span>
    <div class="vid-c"><i>${I.rw}</i><i class="pl">${I.play}</i><i>${I.ff}</i></div>
    <div class="vid-bar"><span>${T.vtime}</span>${I.vol}<span class="sp"></span>${I.full}</div><div class="vid-pr"><i></i></div></div>`;
}
function techBody(v, st) {
  return `<div class="tech">${video(v)}<p class="cap">${T.caption}</p>
    <div class="navb"><button type="button" class="bk${st === 2 ? ' on' : ''}"${st < 2 ? ' disabled' : ''}>${I.cl}<span>${T.back}</span></button><button type="button" class="nx${st >= 1 ? ' on' : ''}"${st < 1 ? ' disabled' : ''}><span>${T.next}</span>${I.cr}</button></div></div>`;
}
const navBtns = (st) => `<button type="button" class="bk${st === 2 ? ' on' : ''}"${st < 2 ? ' disabled' : ''}>${I.cl}<span>${T.back}</span></button><button type="button" class="nx${st >= 1 ? ' on' : ''}"${st < 1 ? ' disabled' : ''}><span>${T.next}</span>${I.cr}</button>`;
// C: подсказка на видео, кнопки — в панели внизу экрана
const techC = () => `<div class="tech"><div class="vid tall"><div class="vid-ph"></div><span class="vid-fs">${I.pip}</span><div class="vid-c"><i>${I.rw}</i><i class="pl">${I.play}</i><i>${I.ff}</i></div><p class="vcap">${T.caption}</p><div class="vid-bar"><span>${T.vtime}</span>${I.vol}<span class="sp"></span>${I.full}</div><div class="vid-pr"><i></i></div></div></div>`;
const dockNav = (st) => `<div class="dock navb">${navBtns(st)}</div>`;
// D: подсказка между круглыми кнопками
const techD = (st) => `<div class="tech">${video('d')}<div class="stepnav"><button type="button" class="sn bk${st === 2 ? ' on' : ''}"${st < 2 ? ' disabled' : ''}><i>${I.back}</i><span>${T.back}</span></button><p class="cap">${T.caption}</p><button type="button" class="sn nx${st >= 1 ? ' on' : ''}"${st < 1 ? ' disabled' : ''}><i>${I.arrR}</i><span>${T.next}</span></button></div></div>`;
const techE = (st) => `<div class="bento bx-tech"><div class="t-vid">${video('e')}</div><p class="t t-cap">${T.caption}</p><button type="button" class="t t-nav bk${st === 2 ? ' on' : ''}"${st < 2 ? ' disabled' : ''}><i class="t-ic">${I.back}</i><span>${T.back}</span></button><button type="button" class="t t-nav nx${st >= 1 ? ' on' : ''}"${st < 1 ? ' disabled' : ''}><i class="t-ic">${I.arrR}</i><span>${T.next}</span></button></div>`;
function tech(v, st) {
  if (v === 'e') return phone(v, screen(v, 2, techE(st)));
  if (v === 'c') return phone(v, screen(v, 2, techC()), dockNav(st), 'has-dock');
  if (v === 'd') return phone(v, screen(v, 2, techD(st)));
  return phone(v, screen(v, 2, techBody(v, st)));
}
function fullVideo(v) {
  return `<div class="ph v${v} fs">${sbar()}<div class="fs-ph"></div><span class="fs-min">${I.pip}</span>
    <div class="fs-b"><b class="fs-t">${T.fsTitle}</b><div class="fs-pr"><i></i></div><div class="fs-tm"><span>${T.fsCur}</span><span>${T.fsDur}</span></div>
    <div class="fs-c"><i>${I.repeat}</i><i>${I.cl}</i><i class="pl">${I.pause}</i><i>${I.cr}</i><i>${I.vol}</i></div></div><i class="home"></i></div>`;
}
function replSheet(v, sel) {
  const items = T.repl.map((n, i) => `<label class="ri${i === sel ? ' on' : ''}"><span class="ri-th" style="background-image:url(img/ex${i + 1}.jpg)"></span><span class="ri-t"><b>${n}</b><small>${T.target}</small>${i === 0 ? `<em>${T.replTag}</em>` : ''}</span><i class="radio"></i></label>`).join('');
  return `<div class="dim"></div><div class="bs"><i class="grab"></i><h3>${T.replTitle}</h3><div class="rl">${items}</div><button type="button" class="big${sel > 0 ? ' on' : ''}"${sel > 0 ? '' : ' disabled'}>${T.replBtn}</button></div>`;
}
function repl(v, sel) {
  if (v === 'e') return phone(v, screen(v, 2, techE(0)), replSheet(v, sel), 'has-bs');
  if (v === 'c') return phone(v, screen(v, 2, techC()), dockNav(0) + replSheet(v, sel), 'has-bs has-dock');
  if (v === 'd') return phone(v, screen(v, 2, techD(0)), replSheet(v, sel), 'has-bs');
  return phone(v, screen(v, 2, techBody(v, 0)), replSheet(v, sel), 'has-bs');
}

/* ---------- История ---------- */
function smooth(p) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)},${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]},${c[1]}`;
  }
  return d;
}
const WAVE = [0.06, 0.92, 0.55, 0.66, 0.34, 0.72, 0.8, 0.52, 0.66, 0.36, 0.1];
let gid = 0;
function chartSvg(empty) {
  const W = 320, H = 130, pad = 6;
  const pts = WAVE.map((y, i) => [Math.round(pad + i * (W - 2 * pad) / (WAVE.length - 1)), Math.round(H - 8 - y * (H - 22))]);
  const line = smooth(pts), id = 'g' + (++gid);
  const grid = [0.25, 0.5, 0.75].map(k => `<path class="gl" d="M0,${(H * k).toFixed(0)}H${W}"/>`).join('');
  if (empty) return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${grid}</svg>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s0"/><stop offset="1" class="s1"/></linearGradient></defs>${grid}<path class="ar" d="${line} L${W - pad},${H} L${pad},${H}Z" fill="url(#${id})"/><path class="ln" d="${line}"/></svg>`;
}
function barsSvg(empty, month) {
  const W = 320, H = 130, n = month ? 4 : 7, gap = month ? 18 : 10, bw = (W - gap * (n - 1)) / n;
  const vals = Array.from({ length: n }, (_, i) => Math.max(0.16, WAVE[Math.round(i * (WAVE.length - 1) / (n - 1))]));
  const mx = vals.indexOf(Math.max(...vals));
  const grid = [0.25, 0.5, 0.75].map(k => `<path class="gl" d="M0,${(H * k).toFixed(0)}H${W}"/>`).join('');
  const bars = empty ? vals.map((_, i) => `<rect class="b0" x="${(i * (bw + gap)).toFixed(1)}" y="${H - 6}" width="${bw.toFixed(1)}" height="6" rx="3"/>`).join('')
    : vals.map((y, i) => { const h = Math.round(y * (H - 10)); return `<rect class="${i === mx ? 'bm' : 'bb'}" x="${(i * (bw + gap)).toFixed(1)}" y="${H - h}" width="${bw.toFixed(1)}" height="${h}" rx="9"/>`; }).join('');
  return `<svg class="chart bars" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${grid}${bars}</svg>`;
}
function dotsSvg(empty, month) {
  const W = 320, H = 130, n = month ? 4 : 7, pad = 8;
  const pts = Array.from({ length: n }, (_, i) => { const y = WAVE[Math.round(i * (WAVE.length - 1) / (n - 1))]; return [Math.round(pad + i * (W - 2 * pad) / (n - 1)), Math.round(H - 12 - Math.max(0.12, y) * (H - 28))]; });
  const grid = pts.map(p => `<path class="gl" d="M${p[0]},0V${H}"/>`).join('');
  if (empty) return `<svg class="chart" viewBox="0 0 ${W} ${H}">${grid}</svg>`;
  const id = 'g' + (++gid), line = smooth(pts);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s0"/><stop offset="1" class="s1"/></linearGradient></defs>${grid}<path class="ar" d="${line} L${W - pad},${H} L${pad},${H}Z" fill="url(#${id})"/><path class="ln" d="${line}"/>${pts.map((p, i) => `<circle class="${i === n - 1 ? 'pt last' : 'pt'}" cx="${p[0]}" cy="${p[1]}" r="${i === n - 1 ? 7 : 4.5}"/>`).join('')}</svg>`;
}
function statList(empty, m) {
  const ic = [I.sets, I.reps, I.scale, I.best];
  return `<div class="sl">${(m ? T.R.statsM : T.stats).map((s, i) => `<div class="sr"><i class="sr-i">${ic[i]}</i><span class="sr-t">${s[0]}<small>${m ? T.R.perM : T.per}</small></span><b class="num">${empty ? '0' : s[1]}${s[2] ? `<small>${s[2]}</small>` : ''}</b></div>`).join('')}</div>`;
}
function statTiles(empty, m) {
  const ic = [I.sets, I.reps, I.scale, I.best];
  return `<div class="stats">${(m ? T.R.statsM : T.stats).map((s, i) => `<div class="st st${i}"><span class="st-h">${ic[i]}<span>${s[0]}</span></span><b class="num">${empty ? '0' : s[1]}${s[2] ? `<small>${s[2]}</small>` : ''}</b><small class="st-p">${m ? T.R.perM : T.per}</small></div>`).join('')}</div>`;
}
const cycCard = (c) => `<div class="cyc cyc-${c}"><span class="cyc-ph" style="background-image:url(img/${CYC[c][1]}.jpg)"></span><i class="cyc-i">${I[CYC[c][0]]}</i><small>${T.cycleLabel}</small><b>${T.cycles[c]}</b></div>`;
function histSets(v) {
  const rows = (k) => [1, 2, 3].map(n => `<div class="hr ${k}"><i class="n">${n}</i><span class="hv"><b class="num">${T.w}</b><small>${T.unitW}</small><b class="num">${T.r}</b><small>${T.unitR}</small></span></div>`).join('');
  const sum = `<div class="sum">${T.sum.map(s => `<div><b class="num">${s[0]}</b><small>${s[1]}</small></div>`).join('')}</div>`;
  if (v === 'c') return `<div class="tc"><div class="hh"><b>${T.warm}</b><span>${T.date}</span></div><div class="hl warm">${rows('warm')}</div>${sum}</div><div class="tc"><div class="hh"><b>${T.work}</b><span>${T.date}</span></div><div class="hl work">${rows('work')}</div></div>`;
  return `<div class="hh"><b>${T.warm}</b><span>${T.date}</span></div><div class="hl warm">${rows('warm')}</div>
    <div class="sum">${T.sum.map(s => `<div><b class="num">${s[0]}</b><small>${s[1]}</small></div>`).join('')}</div>
    <div class="hh"><b>${T.work}</b><span>${T.date}</span></div><div class="hl work">${rows('work')}</div>`;
}
function histBody(v, st, rir) {
  const empty = st === 'empty', month = st === 'month';
  const cyc = month || empty ? 'std' : st;
  const kpi = empty ? '' : `<div class="kpi"><b class="num">${T.total}</b><span>${T.kg}</span><em>${month ? T.deltaM : T.deltaW}</em></div>`;
  const xl = (month ? T.daysM : T.daysW).map(d => `<span>${d}</span>`).join('');
  const sw = month ? `<div class="cs">${['std', 'strong', 'multi', 'pms'].map((c, i) => `<button type="button" data-c="${c}" class="${i === 0 ? 'on' : ''}" aria-label="${T.cycles[c]}">${I[CYC[c][0]]}</button>`).join('')}</div>` : '';
  return `<div class="hist">
    <div class="per">${T.periods.map((p, i) => `<button type="button" class="${(month ? 1 : 0) === i ? 'on' : ''}">${p}</button>`).join('')}</div>
    <div class="ch-h">${T.tonnage}</div>
    <div class="chw${empty ? ' empty' : ''}">${kpi}${v === 'c' ? barsSvg(empty, month) : v === 'd' ? dotsSvg(empty, month) : chartSvg(empty)}<div class="xl">${xl}</div></div>
    ${v === 'd' ? statList(empty, rir === 'month') : statTiles(empty, rir === 'month')}${rir ? rirBlock(v, rir) : ''}${sw}<div class="cyc-w">${cycCard(cyc)}</div>
    ${empty ? `<div class="nod"><small>${T.warm}</small><b>${T.noData}</b></div>` : histSets(v)}</div>`;
}
function histE(st, rir) {
  const empty = st === 'empty', month = st === 'month', cyc = month || empty ? 'std' : st;
  const ic = [I.sets, I.reps, I.scale, I.best];
  const SS = rir === 'month' ? T.R.statsM : T.stats, per = rir === 'month' ? T.R.perM : T.per;
  const tile = (i, cls) => { const s = SS[i]; return `<div class="t st st${i} ${cls}"><i class="t-ic">${ic[i]}</i><span class="t-l">${s[0]}</span><b class="num">${empty ? '0' : s[1]}${s[2] ? `<small>${s[2]}</small>` : ''}</b><small class="st-p">${per}</small></div>`; };
  const kpi = empty ? '' : `<div class="kpi"><b class="num">${T.total}</b><span>${T.kg}</span><em>${month ? T.deltaM : T.deltaW}</em></div>`;
  const xl = (month ? T.daysM : T.daysW).map(d => `<span>${d}</span>`).join('');
  const sw = month ? `<div class="t t-w cs">${['std', 'strong', 'multi', 'pms'].map((c, i) => `<button type="button" data-c="${c}" class="${i === 0 ? 'on' : ''}" aria-label="${T.cycles[c]}">${I[CYC[c][0]]}</button>`).join('')}</div>` : '';
  const rows = (k) => [1, 2, 3].map(n => `<div class="hr ${k}"><i class="n">${n}</i><span class="hv"><b class="num">${T.w}</b><small>${T.unitW}</small><b class="num">${T.r}</b><small>${T.unitR}</small></span></div>`).join('');
  const hist = empty ? `<div class="t t-w nod"><small>${T.warm}</small><b>${T.noData}</b></div>`
    : `<div class="t t-hl"><b class="t-h">${T.warm}</b><small class="t-d">${T.date}</small>${rows('warm')}</div><div class="t t-hl"><b class="t-h">${T.work}</b><small class="t-d">${T.date}</small>${rows('work')}</div>${T.sum.map(x => `<div class="t t-sum"><b class="num">${x[0]}</b><small>${x[1]}</small></div>`).join('')}`;
  return `<div class="hist"><div class="per">${T.periods.map((p, i) => `<button type="button" class="${(month ? 1 : 0) === i ? 'on' : ''}">${p}</button>`).join('')}</div>
    <div class="bento bx-hist"><div class="t t-w chw${empty ? ' empty' : ''}"><span class="ch-h">${T.tonnage}</span>${kpi}${chartSvg(empty)}<div class="xl">${xl}</div></div>
    ${tile(0, 'tall')}${tile(1, '')}${tile(2, '')}${tile(3, 't-w wide')}${rir ? rirBlock('e', rir) : ''}${sw}<div class="t-w cyc-w">${cycCard(cyc)}</div>${hist}</div></div>`;
}
// экран сразу открыт на графике: так видно, чем отличаются недели цикла
const hist = (v, st) => phone(v, screen(v, 1, v === 'e' ? histE(st) : histBody(v, st)), '', '', '.per');

/* ---------- Подходы ---------- */
function muscles(v) {
  const li = T.mus.map(m => `<li style="--c:${m[2]};--p:${m[1]}"><span class="m-n"><i></i>${m[0]}</span><b class="num">${m[1]}<small>%</small></b><span class="m-bar"><i></i></span></li>`).join('');
  const stack = v === 'b' ? `<div class="mstack">${T.mus.map(m => `<i style="--c:${m[2]};flex:${m[1]}"></i>`).join('')}<i class="rest" style="flex:5"></i></div>` : '';
  if (v === 'd') { const L = li.split('</li>').filter(Boolean).map(x => x + '</li>'); return `<div class="mus"><small class="mus-h">${T.muscles}</small><div class="mus-in md"><ul>${L[0]}${L[2]}</ul><div class="fig"><span class="body"></span></div><ul>${L[1]}${L[3]}</ul></div></div>`; }
  return `<div class="mus"><small class="mus-h">${T.muscles}</small>${stack}<div class="mus-in"><ul>${li}</ul><div class="fig"><span class="body"></span></div></div></div>`;
}
function setRow(k, n, s, v) {
  const act = s === 'done' ? I.check : s === 'act' ? I.check : I.play;
  if (v === 'd') return `<div class="row ${k} ${s}"><i class="n">${n}</i><div class="rc"><span class="f"><b class="num">${T.w}</b><small>${T.unitW}</small></span><span class="f"><b class="num">${T.r}</b><small>${T.unitR}</small></span><button type="button" class="go" aria-label="">${act}</button></div></div>`;
  return `<div class="row ${k} ${s}"><i class="n">${n}</i><span class="f"><b class="num">${T.w}</b><small>${T.unitW}</small></span><span class="f"><b class="num">${T.r}</b><small>${T.unitR}</small></span><button type="button" class="go" aria-label="">${act}</button></div>`;
}
function timerRow(stopped, time) {
  const tm = time || T.timer, sec = +tm.split(':')[1];
  return `<div class="tmr${stopped ? ' paused' : ''}"><b class="num"${stopped ? '' : ` data-tick="${sec}"`}>${tm}</b><button type="button" class="t-go">${stopped ? I.play : I.check}<span>${stopped ? T.cont : T.finish}</span></button><button type="button" class="t-st">${I.stop}<span>${T.stop}</span></button></div>`;
}
function setsBody(v, st) {
  const done1 = st !== 'empty';
  const timer = st === 'start' || st === 'stop' || st === 'finish';
  const dots = (k) => `<span class="dots">${[0, 1, 2].map(i => `<i class="${k === 'warm' && done1 && i === 0 ? 'ok' : ''}"></i>`).join('')}</span>`;
  const head = (k, t) => `<div class="sh ${k}"><b>${t}</b>${dots(k)}<button type="button" class="plus" aria-label="+">${I.plus}</button></div><small class="date">${T.date}</small>`;
  const warm = [1, 2, 3].map(n => {
    const s = n === 1 && done1 ? 'done' : n === 2 && timer ? 'act' : 'todo';
    return setRow('warm', n, s, v) + (n === 2 && timer && v !== 'c' ? timerRow(st === 'stop') : '');
  }).join('');
  const work = [1, 2, 3].map(n => setRow('work', n, 'todo', v)).join('');
  const tl = v === 'd' ? ' tl' : '';
  if (v === 'c') return `<div class="sets">${muscles(v)}<div class="tc">${head('warm', T.warm)}<div class="rows" data-k="warm">${warm}</div></div><div class="tc">${head('work', T.work)}<div class="rows" data-k="work">${work}</div></div></div>`;
  return `<div class="sets">${muscles(v)}${head('warm', T.warm)}<div class="rows${tl}" data-k="warm">${warm}</div>${head('work', T.work)}<div class="rows${tl}" data-k="work">${work}</div></div>`;
}
const musE = () => `<div class="t t-fig mus"><small class="mus-h">${T.muscles}</small><span class="body"></span></div>${T.mus.map(m => `<div class="t t-m" style="--c:${m[2]}"><b class="num">${m[1]}<small>%</small></b><span>${m[0]}</span></div>`).join('')}`;
function setsE(st) {
  const done1 = st !== 'empty', timer = st === 'start' || st === 'stop' || st === 'finish';
  const dots = (k) => `<span class="dots">${[0, 1, 2].map(i => `<i class="${k === 'warm' && done1 && i === 0 ? 'ok' : ''}"></i>`).join('')}</span>`;
  const head = (k, t) => `<div class="t t-w t-sh"><div class="sh ${k}"><b>${t}</b>${dots(k)}<button type="button" class="plus" data-k="${k}" aria-label="+">${I.plus}</button></div><small class="date">${T.date}</small></div>`;
  const warm = [1, 2, 3].map(n => { const s = n === 1 && done1 ? 'done' : n === 2 && timer ? 'act' : 'todo'; return setRow('warm', n, s, 'e') + (n === 2 && timer ? timerRow(st === 'stop') : ''); }).join('');
  const work = [1, 2, 3].map(n => setRow('work', n, 'todo', 'e')).join('');
  return `<div class="sets"><div class="bento bx-sets">${musE()}
    ${head('warm', T.warm)}<div class="rows t-w" data-k="warm">${warm}</div>${head('work', T.work)}<div class="rows t-w" data-k="work">${work}</div></div></div>`;
}
function finishSheet(z) {
  const rz = z ? T.R.win[z] : null;
  return `<div class="dim"></div><div class="bs win"><i class="grab"></i><span class="win-i">${I.flame}</span><h3>${T.winA}<em>${T.winB}</em></h3><p>${T.winText}</p>
    <div class="win-ch"><span><i class="wi">${I.sets}</i><b class="num">${T.w}</b><small>${T.unitW}</small></span><span><i class="wi">${I.reps}</i><b class="num">${T.r}</b><small>${T.unitR}</small></span>${rz ? `<span class="rchip z-${z}"><i class="wi"><i class="zd"></i></i><b class="num">${rz[0]}</b><small>RIR</small></span>` : ''}</div>
    ${rz ? `<p class="rhint z-${z}"><i class="zd"></i>${rz[1]}</p>` : ''}<div class="win-ph"></div><button type="button" class="big on">${I.share}<span>${T.share}</span></button><button type="button" class="big ghost"><span>${T.nextSet}</span>${I.arrR}</button></div>`;
}
function sets(v, st) {
  const fin = st === 'finish', tm = st === 'start' || st === 'stop' || fin;
  // C: таймер подхода — в панели внизу экрана
  const dock = v === 'c' && tm ? `<div class="dock dock-t">${timerRow(st === 'stop')}</div>` : '';
  const cls = [fin ? 'has-bs' : '', dock ? 'has-dock' : ''].filter(Boolean).join(' ');
  return phone(v, screen(v, 0, v === 'e' ? setsE(st) : setsBody(v, st), { right: st === 'stop' }), dock + (fin ? finishSheet() : ''), cls, fin ? '' : '.mus');
}

/* ---------- RIR ---------- */
const zd = (z) => `<i class="zd z-${z}"></i>`;
function legend(counts) { return `<ul class="zl">${T.R.zones.map((zz, i) => `<li class="z-${zz[1]}"><span>${zd(zz[1])}${zz[0]}</span><b>${counts[i]}</b></li>`).join('')}</ul>`; }
function scoreCard(S, withTip) {
  const ic = S.z === 'n' ? I.check : S.z === 'd' ? I.dn2 : I.flame;
  return `<div class="score z-${S.z}${S.cls || ''}"><i class="sc-i">${ic}</i><div class="sc-b"><small>${T.R.load}</small><b>${S.title}</b><p>${S.text}</p>${withTip && S.tip ? `<p class="tip">${S.tip}</p>` : ''}</div><em class="sc-n">${S.score}</em></div>`;
}
function rirBlock(v, key) {
  const tw = v === 'e' ? ' t t-w' : '';
  if (key === 'none') return `<div class="rirb none${tw}"><b class="rirb-t">${T.R.close}</b><div class="rghost">${[3, 5, 4, 7, 3, 6, 5].map(h => `<i style="height:${h * 8}px"></i>`).join('')}</div><p>${T.R.noRir}</p></div>`;
  const H = T.R.hist[key], month = key === 'month';
  const labels = month ? T.R.weeks4 : T.daysW.map(d => d.slice(0, 5));
  const bars = H.bars.map(b => b ? `<span class="cbar">${b[0] ? `<i class="z-f" style="flex:${b[0]}"></i>` : ''}${b[1] ? `<i class="z-d" style="flex:${b[1]}"></i>` : ''}<i class="z-n" style="flex:${b[2]}"></i></span>` : '<span class="cbar e"><i></i></span>').join('');
  return `<div class="rirb${tw}"><div class="rirb-h"><b class="rirb-t">${T.R.close}</b><small>${month ? T.R.perM : T.R.perW}</small></div><div class="cbars">${bars}</div><div class="cxl">${labels.map(l => `<span>${l}</span>`).join('')}</div>${legend(H.counts)}</div>${scoreCard(Object.assign({}, H, { cls: tw }), true)}`;
}
function accRow(v, k, n, s, tag) {
  const t = (k === 'warm' ? T.R.warmN : T.R.workN) + ' ' + n, sub = s === 'done' || k === 'warm' ? T.R.x : T.R.reps10;
  return `<div class="acc ${k} ${s}"><i class="n">${n}</i><span class="acc-t"><b>${t}</b><small>${sub}${tag ? `<em class="rtag z-n">RIR ${tag}</em>` : ''}</small></span><button type="button" class="acc-b">${s === 'done' ? I.check : I.chevD}</button></div>`;
}
function accOpen(v, n, o) {
  const act = o.act === 'start' ? `<button type="button" class="startb">${I.tabTech}<span>${T.R.start}</span></button>`
    : o.act === 'run' ? timerRow(false, T.R.t42) : `<p class="stime">${I.clock}<span>${T.R.setTime} ${T.R.t48}</span></p>`;
  return `<div class="acc open work${o.err ? ' err' : ''}"><div class="acc-h"><i class="n">${n}</i><b>${T.R.workN} ${n}</b><button type="button" class="acc-b">${I.chevU}</button></div>
    <div class="fl2"><div><small class="lab">${T.R.weight}</small><span class="f"><b class="num">${T.w}</b><small>${T.unitW}</small></span></div><div><small class="lab">${T.R.reps}</small><span class="stp"><i>−</i><b class="num">${T.r}</b><i>+</i></span></div></div>
    ${act}<div class="rir-h"><small class="lab">${T.R.label}</small><a>${T.R.what}</a></div>
    <div class="rir">${T.R.opts.map((x, i) => `<button type="button" class="${o.rir === i ? 'on' : ''}">${x}</button>`).join('')}</div>
    ${o.rir != null ? `<p class="rhint z-n">${zd('n')}${T.R.hint2}</p>` : ''}${o.err ? `<p class="rerr">${T.R.err}</p>` : ''}
    <button type="button" class="saveb${o.save ? ' on' : ''}"${o.save ? '' : ' disabled'}>${T.R.save}</button></div>`;
}
function setsV2Body(v, st) {
  const saved = st === 'saved' || st === 'toast' || st === 'what' || st.indexOf('win') === 0;
  const dots = (k) => `<span class="dots">${[0, 1, 2].map(i => `<i class="${k === 'warm' || (k === 'work' && saved && i === 0) ? 'ok' : ''}"></i>`).join('')}</span>`;
  const head = (k, t) => `<div class="sh ${k}"><b>${t}</b>${dots(k)}<button type="button" class="plus2" aria-label="+">${I.plus}</button></div><small class="date">${T.date}</small>`;
  const warm = [1, 2, 3].map(n => accRow(v, 'warm', n, 'done')).join('');
  const o = { base: { act: 'start' }, run: { act: 'run' }, chosen: { act: 'time', rir: 2, save: true }, error: { act: 'time', err: true, save: true } }[st];
  const work = saved ? accRow(v, 'work', 1, 'done', '2') + accOpen(v, 2, { act: 'start' }) + accRow(v, 'work', 3, 'todo')
    : accOpen(v, 1, o) + accRow(v, 'work', 2, 'todo') + accRow(v, 'work', 3, 'todo');
  const tl = v === 'd' ? ' tl' : '';
  const g = (k, t, rows) => v === 'c' ? `<div class="tc">${head(k, t)}<div class="accs">${rows}</div></div>` : v === 'e' ? `<div class="t t-w t-sh">${head(k, t)}</div><div class="accs t-w${tl}">${rows}</div>` : `${head(k, t)}<div class="accs${tl}">${rows}</div>`;
  const mus = v === 'e' ? '' : muscles(v);
  const inner = v === 'e' ? `<div class="bento bx-sets">${musE()}${g('warm', T.warm, warm)}${g('work', T.work, work)}</div>` : `${mus}${g('warm', T.warm, warm)}${g('work', T.work, work)}`;
  return `<div class="sets v2">${inner}</div>`;
}
function whatSheet() {
  return `<div class="dim"></div><div class="bs rirs"><i class="grab"></i><div class="rirs-h"><h3>${T.R.sheetT}</h3><span class="rx">${I.x}</span></div><p class="rirs-p">${T.R.sheetP}</p>
    <div class="rops">${T.R.sheetO.map(o => `<div class="rop z-${o[3]}"><span><b>${o[0]}</b><small>${o[1]}</small></span><em class="num">${o[2]}</em></div>`).join('')}</div>
    <p class="rtip"><i class="tbx">${I.flame}</i><span>${T.R.sheetTip}</span></p><button type="button" class="big on">${T.R.ok}</button></div>`;
}
function setsV2(v, st) {
  let over = '', cls = '', focus = '.accs .open';
  if (st === 'what') { over = whatSheet(); cls = 'has-bs'; focus = ''; }
  if (st.indexOf('win') === 0) { over = finishSheet(st.slice(4)); cls = 'has-bs'; focus = ''; }
  if (st === 'toast') over = `<div class="toast"><i class="tbx">${I.check}</i><span><b>${T.R.toastT}</b><small>${T.R.toastS}</small></span></div>`;
  return phone(v, screen(v, 0, setsV2Body(v, st)), over, cls, focus);
}
function summary(v, st) {
  const S = T.R.sum[st], ic = [I.cStd, I.sets, I.reps, I.scale];
  const hbar = `<div class="hbar">${S.bar.map((x, i) => `<i class="z-${['f', 'n', 'd'][i]}" style="flex:${x}"></i>`).join('')}</div>`;
  const counts = [S.counts[0], S.counts[1], S.counts[2]];
  const tw = v === 'e' ? ' t t-w' : '';
  const stats = `<div class="stats sum4${v === 'e' ? ' bento' : ''}">${T.R.sumStats.map((x, i) => `<div class="st st${i}${v === 'e' ? ' t' + (i === 0 ? ' tall' : i === 3 ? ' t-w wide' : '') : ''}">${v === 'e' ? `<i class="t-ic">${ic[i]}</i><span class="t-l">${x[0]}</span>` : `<span class="st-h">${ic[i]}<span>${x[0]}</span></span>`}<b class="num">${x[1]}</b></div>`).join('')}</div>`;
  const body = `<div class="sumh${tw}"><span class="sumh-i">${I.flame}</span><h2>${S.t}</h2><p>${S.s}</p></div>${stats}
    <div class="rirb${tw}"><div class="rirb-h"><b class="rirb-t">${T.R.close}</b><small>${T.R.perT}</small></div>${hbar}${legend(counts)}</div>
    ${scoreCard(Object.assign({}, S, { cls: tw }), false)}
    <div class="exl-h">${T.R.exHead}</div><div class="exl${tw}">${T.R.exList.map((e, i) => `<div class="exi"><span><b>${e[0]}</b><small>${e[1]}</small></span><em class="rtag z-${S.tags[i][1]}">${S.tags[i][0]}</em></div>`).join('')}</div>
    <button type="button" class="big on">${T.share}</button><button type="button" class="big ghost">${T.R.done}</button>`;
  return phone(v, `${nav(false, T.R.sumTitle)}<div class="sumw">${body}</div>`, '', 'sumph');
}
const histR = (v, key) => phone(v, screen(v, 1, v === 'e' ? histE(key === 'month' ? 'month' : 'std', key) : histBody(v, key === 'month' ? 'month' : 'std', key)), '', '', '.rirb');

/* ---------- цепочки ---------- */
const CHAIN = [
  { title: 'Техника', items: [['Техника', v => tech(v, 0)], ['Упражнение выполнено', v => tech(v, 1)], ['Возврат к предыдущему', v => tech(v, 2)], ['Полноэкранное видео', v => fullVideo(v)], ['Заменить упражнение', v => repl(v, 0)], ['Заменить упражнение · выбор', v => repl(v, 2)]] },
  { title: 'История', items: [['Заглушка', v => hist(v, 'empty')], ['Неделя · Стандартная неделя', v => hist(v, 'std')], ['Неделя · Усиленная неделя', v => hist(v, 'strong')], ['Неделя · Многоповторная неделя', v => hist(v, 'multi')], ['Неделя · ПМС', v => hist(v, 'pms')], ['Месяц', v => hist(v, 'month')]] },
  { title: 'Подходы', items: [['Заглушка', v => sets(v, 'empty')], ['Базовый экран', v => sets(v, 'base')], ['Старт таймера', v => sets(v, 'start')], ['Остановить таймер', v => sets(v, 'stop')], ['Завершить подход', v => sets(v, 'finish')]] },
  { title: 'Подходы + RIR', items: [['Базовый экран', v => setsV2(v, 'base')], ['Подход идёт', v => setsV2(v, 'run')], ['RIR выбран', v => setsV2(v, 'chosen')], ['Ошибка — RIR не выбран', v => setsV2(v, 'error')], ['Подход сохранён', v => setsV2(v, 'saved')], ['Что такое RIR', v => setsV2(v, 'what')], ['Окно после подхода · около отказа', v => setsV2(v, 'win-n')], ['Окно после подхода · отказ', v => setsV2(v, 'win-f')], ['Окно после подхода · далеко', v => setsV2(v, 'win-d')], ['Подход сохранён — уведомление', v => setsV2(v, 'toast')]] },
  { title: 'Итоги тренировки', items: [['Всё в рабочей зоне', v => summary(v, 'ok')], ['Треть далеко от отказа', v => summary(v, 'far')], ['Почти всё в отказ', v => summary(v, 'fail')]] },
  { title: 'История + RIR', items: [['Неделя · рабочая зона', v => histR(v, 'work')], ['Неделя · далеко от отказа', v => histR(v, 'far')], ['Неделя · много отказов', v => histR(v, 'fail')], ['Неделя · нет данных', v => histR(v, 'none')], ['Месяц · рабочая зона', v => histR(v, 'month')]] }
];

function render(v) {
  gid = 0;
  const vv = VARS.find(x => x.id === v) || VARS[0];
  document.getElementById('vnote').innerHTML = `<b>${vv.id.toUpperCase()} · ${vv.name}.</b> ${vv.desc}`;
  document.querySelectorAll('#vsw button').forEach(b => b.classList.toggle('on', b.dataset.v === vv.id));
  document.getElementById('app').innerHTML = CHAIN.map(sec => `<section class="sec"><div class="sec-h"><h2>${sec.title}</h2><span>${sec.items.length} ${sec.items.length < 5 ? 'экрана' : 'экранов'}</span></div>
    <div class="strip">${sec.items.map((it, i) => `<figure class="cell"><figcaption><b>${i + 1}</b>${it[0]}</figcaption>${it[1](vv.id)}</figure>`).join('')}</div></section>`).join('');
  // прокрутка внутри телефона к главной части экрана
  document.querySelectorAll('.ph[data-focus]').forEach(ph => { const el = ph.querySelector(ph.dataset.focus), sc = ph.querySelector('.scr'); if (el && sc) sc.scrollTop = el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 58; ph.classList.toggle('scrolled', sc.scrollTop > 8); });
  startTimers();
}

/* ---------- живые места: «+», недели цикла, таймер ---------- */
let tick = null;
function startTimers() {
  clearInterval(tick);
  tick = setInterval(() => document.querySelectorAll('[data-tick]').forEach(el => {
    let s = (+el.dataset.tick + 1) % 3600; el.dataset.tick = s;
    el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }), 1000);
}
document.addEventListener('scroll', (e) => { const sc = e.target; if (sc.classList && sc.classList.contains('scr')) sc.parentNode.classList.toggle('scrolled', sc.scrollTop > 8); }, true);
document.addEventListener('click', (e) => {
  const plus = e.target.closest('.plus');
  if (plus) {
    const rows = plus.dataset.k ? plus.closest('.ph').querySelector(`.rows[data-k="${plus.dataset.k}"]`) : plus.closest('.sh').nextElementSibling.nextElementSibling;
    const k = rows.dataset.k, n = rows.querySelectorAll('.row').length + 1;
    const vm = plus.closest('.ph').className.match(/\bv([a-e])\b/);
    rows.insertAdjacentHTML('beforeend', setRow(k, n, 'todo', vm ? vm[1] : 'a'));
    rows.lastElementChild.classList.add('new');
    return;
  }
  const cb = e.target.closest('.cs button');
  if (cb) {
    const ph = cb.closest('.ph');
    cb.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === cb));
    ph.querySelector('.cyc-w').innerHTML = cycCard(cb.dataset.c);
    return;
  }
  const vb = e.target.closest('#vsw button');
  if (vb) { render(vb.dataset.v); history.replaceState(null, '', '#' + vb.dataset.v); window.scrollTo({ top: 0 }); }
});

document.getElementById('vsw').innerHTML = VARS.map(x => `<button type="button" data-v="${x.id}"><b>${x.id.toUpperCase()}</b><span>${x.name}</span></button>`).join('');
render((location.hash || '#a').slice(1));
