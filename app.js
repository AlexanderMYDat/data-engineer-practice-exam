'use strict'
const BANK = window.QUESTIONS
const BY_ID = new Map(BANK.map(q => [q.id, q]))
for (const q of BANK) q.pick = q.options.filter(o => o.ok).length // how many answers to select
const MINUTES = 30, PASS = 72 // PASS: a study target in percent, not an official score
const DOMAINS = { D1: 34, D2: 26, D3: 22, D4: 18 } // weight of each domain in the real exam, in percent
const LETTERS = 'ABCDEF'

const TEXT = {
  en: {
    title: 'Data Engineer Practice Exam', sub: 'Free, unofficial practice for the AWS DEA-C01 exam', language: 'Language',
    examBig: (n, m) => `${n} questions, ${m} minutes`,
    examIntro: 'A short exam that mixes the four domains of the certification. You see the answers and explanations at the end, and your score is a percentage. The questions stay the same, and their order changes every time. The clock keeps running if you close the page.',
    startExam: 'Start exam',
    domains: { D1: 'Data ingestion and transformation', D2: 'Data store management', D3: 'Data operations and support', D4: 'Data security and governance' },
    sheet: 'Your answer sheet', sheetHint: 'Each bubble is a question. It shows how you answered it last time.', count: n => `${n} questions`, weight: n => `${n}% of the real exam`,
    kRight: 'Right', kWrong: 'Wrong', kNew: 'Not answered yet', kDone: 'Answered', kFlag: 'Marked', kOpen: 'Unanswered',
    history: 'Past results', noHistory: 'Your scores will be listed here when you finish an exam.',
    clear: 'Delete my results', clearAsk: 'Delete all of your results?', clearText: 'This removes your past scores and the record of each question from this device. You cannot undo it.', clearYes: 'Delete results',
    resumeExam: n => `You have an exam in progress, ${n}.`, resume: 'Resume', discard: 'Discard', replaceAsk: 'Discard it and start again?', keep: 'Keep it',
    of: (a, b) => `${a} of ${b}`, question: 'Question',
    mark: 'Mark', map: 'Questions', back: 'Back', next: 'Next', finish: 'Finish', leave: 'Exit',
    pick: n => `Select ${{ 2: 'TWO', 3: 'THREE' }[n]}.`, pickFull: n => `Select only ${{ 2: 'two', 3: 'three' }[n]}. Clear one to change your answer.`,
    right: 'Correct', wrong: 'Incorrect', unanswered: 'Not answered',
    tagRight: 'Correct answer', tagYours: 'Your answer', tagYoursRight: 'Your answer, correct',
    source: 'AWS documentation', close: 'Close', cancel: 'Keep going',
    finishAsk: 'Finish and see your score?', finishOpen: n => n === 1 ? 'One question is unanswered. It counts as wrong.' : `${n} questions are unanswered. They count as wrong.`, finishAll: 'You answered every question.',
    leaveAsk: 'Exit this exam?', leaveText: 'Your answers are saved, but the clock keeps running.',
    timeUp: 'Time is up. Unanswered questions count as wrong.',
    results: 'Your result', scoreText: (a, b) => `${a} of ${b} questions correct.`,
    passYes: `That is above the ${PASS}% study target.`, passNo: `The study target is ${PASS}%.`,
    reviewAll: 'Review all answers', reviewMissed: 'Review the ones I missed',
    byDomain: 'By domain', byQuestion: 'Review the questions', reviewText: 'Choose a question to see its explanation.',
    home: 'Back to start', minutes: m => `${m} min`, toResults: 'Results',
    about: 'An independent study project with original questions. It is not affiliated with or endorsed by Amazon Web Services.'
  },
  es: {
    title: 'Examen de práctica Data Engineer', sub: 'Práctica gratuita y no oficial para el examen DEA-C01 de AWS', language: 'Idioma',
    examBig: (n, m) => `${n} preguntas, ${m} minutos`,
    examIntro: 'Un examen corto que mezcla los cuatro dominios de la certificación. Ves las respuestas y explicaciones al final, y tu nota es un porcentaje. Las preguntas son siempre las mismas y su orden cambia cada vez. El reloj sigue corriendo si cierras la página.',
    startExam: 'Empezar examen',
    domains: { D1: 'Ingesta y transformación de datos', D2: 'Administración de almacenes de datos', D3: 'Operaciones y soporte de datos', D4: 'Seguridad y gobernanza de datos' },
    sheet: 'Tu hoja de respuestas', sheetHint: 'Cada burbuja es una pregunta. Muestra cómo la respondiste la última vez.', count: n => `${n} preguntas`, weight: n => `${n} % del examen real`,
    kRight: 'Correcta', kWrong: 'Incorrecta', kNew: 'Sin responder aún', kDone: 'Respondida', kFlag: 'Marcada', kOpen: 'Sin responder',
    history: 'Resultados anteriores', noHistory: 'Tus notas aparecerán aquí cuando termines un examen.',
    clear: 'Borrar mis resultados', clearAsk: '¿Borrar todos tus resultados?', clearText: 'Se eliminan de este dispositivo tus notas anteriores y el registro de cada pregunta. No se puede deshacer.', clearYes: 'Borrar resultados',
    resumeExam: n => `Tienes un examen en curso, ${n}.`, resume: 'Continuar', discard: 'Descartar', replaceAsk: '¿Descartarlo y empezar de nuevo?', keep: 'Conservarlo',
    of: (a, b) => `${a} de ${b}`, question: 'Pregunta',
    mark: 'Marcar', map: 'Preguntas', back: 'Atrás', next: 'Siguiente', finish: 'Terminar', leave: 'Salir',
    pick: n => `Selecciona ${{ 2: 'DOS', 3: 'TRES' }[n]}.`, pickFull: n => `Selecciona solo ${{ 2: 'dos', 3: 'tres' }[n]}. Quita una para cambiar tu respuesta.`,
    right: 'Correcto', wrong: 'Incorrecto', unanswered: 'Sin responder',
    tagRight: 'Respuesta correcta', tagYours: 'Tu respuesta', tagYoursRight: 'Tu respuesta, correcta',
    source: 'Documentación de AWS', close: 'Cerrar', cancel: 'Seguir',
    finishAsk: '¿Terminar y ver tu nota?', finishOpen: n => n === 1 ? 'Queda una pregunta sin responder. Cuenta como incorrecta.' : `Quedan ${n} preguntas sin responder. Cuentan como incorrectas.`, finishAll: 'Respondiste todas las preguntas.',
    leaveAsk: '¿Salir de este examen?', leaveText: 'Tus respuestas quedan guardadas, pero el reloj sigue corriendo.',
    timeUp: 'Se acabó el tiempo. Las preguntas sin responder cuentan como incorrectas.',
    results: 'Tu resultado', scoreText: (a, b) => `${a} de ${b} preguntas correctas.`,
    passYes: `Está por encima del objetivo de estudio del ${PASS} %.`, passNo: `El objetivo de estudio es ${PASS} %.`,
    reviewAll: 'Revisar todas las respuestas', reviewMissed: 'Revisar las que fallé',
    byDomain: 'Por dominio', byQuestion: 'Revisar las preguntas', reviewText: 'Elige una pregunta para ver su explicación.',
    home: 'Volver al inicio', minutes: m => `${m} min`, toResults: 'Resultados',
    about: 'Un proyecto de estudio independiente con preguntas originales. No está afiliado a Amazon Web Services ni cuenta con su respaldo.'
  }
}

// Storage. The app still works if the browser blocks it. The prefix keeps the keys apart
// from other sites on the same address, such as other GitHub Pages projects.
const PREFIX = 'de-practice-exam.'
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(PREFIX + k)) ?? d } catch { return d } },
  set(k, v) { try { v === null ? localStorage.removeItem(PREFIX + k) : localStorage.setItem(PREFIX + k, JSON.stringify(v)) } catch {} }
}
let lang = store.get('lang', 'en') === 'es' ? 'es' : 'en'
let stats = store.get('stats', {})       // question id -> 1 right, 0 wrong
let history_ = store.get('history', [])
let session = store.get('session', null)
if (session && !session.items?.every(it => BY_ID.has(it.id) && it.order.length === BY_ID.get(it.id).options.length)) { session = null; store.set('session', null) }
let tick = null

const app = document.getElementById('app')
const t = () => TEXT[lang]
const save = () => store.set('session', session)

function h(tag, props, ...kids) {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === false || v == null) continue
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v)
    else if (k === 'class') e.className = v
    else e.setAttribute(k, v === true ? '' : v)
  }
  e.append(...kids.flat(9).filter(k => k != null && k !== false))
  return e
}
function shuffle(a) {
  a = [...a]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const isRight = it => { const q = BY_ID.get(it.id); return it.sel.length === q.pick && it.sel.every(i => q.options[i].ok) }
const pct = (a, b) => b ? Math.round(a / b * 100) : 0
const percent = n => lang === 'es' ? `${n}\u00a0%` : `${n}%`

function start() {
  session = {
    i: 0, start: Date.now(), deadline: Date.now() + MINUTES * 60000, done: false,
    items: shuffle(BANK).map(q => ({ id: q.id, order: shuffle(q.options.map((_, i) => i)), sel: [], flag: false }))
  }
  save(); renderSession(true)
}
function finish(timeUp) {
  document.querySelectorAll('dialog').forEach(d => d.remove())
  session.done = true; session.timeUp = !!timeUp
  const end = Math.min(Date.now(), session.deadline), right = session.items.filter(isRight).length
  for (const it of session.items) stats[it.id] = isRight(it) ? 1 : 0
  store.set('stats', stats)
  history_.unshift({ at: end, right, total: session.items.length, minutes: Math.max(1, Math.round((end - session.start) / 60000)) })
  history_ = history_.slice(0, 30); store.set('history', history_)
  save(); renderResults()
}

function show(node, focus) {
  clearInterval(tick); tick = null
  document.documentElement.lang = lang; document.title = t().title
  app.replaceChildren(node)
  if (focus) { window.scrollTo(0, 0); app.querySelector('[data-focus]')?.focus({ preventScroll: true }) }
}
function segment(label, choices, value, pick) {
  return h('div', { class: 'pickone', role: 'group', 'aria-label': label }, choices.map(([v, text, l]) =>
    h('button', { type: 'button', lang: l, 'aria-pressed': String(v === value), onclick: () => pick(v) }, text)))
}
// A button that starts something: what it does on the left, how much it takes on the right.
const startButton = (text, amount, onclick) => h('button', { type: 'button', class: 'btn btn-main btn-start', onclick }, h('span', null, text), ' ', h('small', null, amount))
const languageSwitch = redraw => segment(t().language, [['en', 'English', 'en'], ['es', 'Español', 'es']], lang, v => { lang = v; store.set('lang', v); redraw() })
function dialog(title, body, actions) {
  const d = h('dialog', { 'aria-labelledby': 'dlg-title', onclose: () => d.remove(), onclick: e => { if (e.target === d) d.close() } },
    h('div', null, h('h2', { id: 'dlg-title' }, title), body, h('div', { class: 'dlg-actions' }, actions.map(([text, fn, main]) =>
      h('button', { type: 'button', class: main ? 'btn btn-main' : 'btn', onclick: () => { d.close(); fn?.() } }, text)))))
  document.body.append(d); d.showModal(); return d
}
const keyList = entries => h('ul', { class: 'key' }, entries.map(([c, text]) => h('li', null, h('i', { class: c }), text)))
const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }

// Home
function renderHome() {
  const T = t(), open = session && !session.done
  if (open && Date.now() >= session.deadline) return finish(true)
  const begin = go => open ? dialog(T.replaceAsk, h('p', null, status()), [[T.discard, go, true], [T.keep]]) : go()
  const status = () => T.resumeExam(T.of(session.items.filter(it => it.sel.length).length, session.items.length))
  const known = (q, v) => stats[q.id] === v
  show(h('main', { class: 'home' },
    h('header', { class: 'top' }, h('div', null, h('h1', { tabindex: '-1', 'data-focus': true }, T.title), h('p', null, T.sub)), languageSwitch(renderHome)),
    open && h('div', { class: 'resume' },
      h('p', null, h('strong', null, status())),
      h('div', null,
        h('button', { type: 'button', class: 'btn btn-main', onclick: () => renderSession(true) }, T.resume),
        h('button', { type: 'button', class: 'btn-text', onclick: () => { session = null; save(); renderHome() } }, T.discard))),
    h('div', { class: 'columns' },
      h('div', { class: 'start' },
        h('section', { 'aria-labelledby': 'exam' }, h('h2', { class: 'big', id: 'exam' }, T.examBig(BANK.length, MINUTES)), h('p', null, T.examIntro),
          startButton(T.startExam, T.minutes(MINUTES), () => begin(start)))),
      h('section', { class: 'sheet', 'aria-label': T.sheet },
        h('header', null, h('h2', null, T.sheet), h('p', null, T.count(BANK.length))),
        h('p', { class: 'sheet-hint' }, T.sheetHint),
        Object.entries(DOMAINS).map(([d, weight]) => h('section', { class: 'block' },
          h('div', null, h('h3', null, T.domains[d]), h('p', null, `${T.count(BANK.filter(q => q.domain === d).length)}, ${T.weight(weight)}`)),
          h('div', { class: 'bubbles', 'aria-hidden': 'true' }, BANK.filter(q => q.domain === d).map(q => h('i', { class: known(q, 1) ? 'right' : known(q, 0) ? 'wrong' : '' }, String(BANK.indexOf(q) + 1)))))),
        keyList([['right', `${T.kRight} (${BANK.filter(q => known(q, 1)).length})`], ['wrong', `${T.kWrong} (${BANK.filter(q => known(q, 0)).length})`], ['', `${T.kNew} (${BANK.filter(q => !(q.id in stats)).length})`]]))),
    h('section', { class: 'past' }, h('h2', null, T.history),
      history_.length ? [
        h('table', null, h('tbody', null, history_.slice(0, 8).map(r => h('tr', null,
          h('td', null, new Date(r.at).toLocaleDateString(lang, { day: 'numeric', month: 'short' })), h('td', null, T.of(r.right, r.total)), h('td', null, T.minutes(r.minutes)), h('td', null, percent(pct(r.right, r.total))))))),
        h('button', { type: 'button', class: 'btn-text', onclick: () => dialog(T.clearAsk, h('p', null, T.clearText), [[T.clearYes, () => { stats = {}; history_ = []; store.set('stats', null); store.set('history', null); renderHome() }, true], [T.cancel]]) }, T.clear)
      ] : h('p', null, T.noHistory)),
    h('footer', { class: 'about' }, h('p', null, T.about))))
}

// Session
const stateOf = it => [session.done ? (isRight(it) ? 'right' : 'wrong') : it.sel.length ? 'done' : '', it.flag ? 'flag' : ''].filter(Boolean).join(' ')
function map(onpick) {
  const T = t()
  return h('div', { class: 'map' }, session.items.map((it, n) => {
    const s = stateOf(it), names = s.split(' ').map(x => ({ right: T.kRight, wrong: T.kWrong, done: T.kDone, flag: T.kFlag, '': T.kOpen })[x]).join(', ')
    return h('button', { type: 'button', class: s, 'aria-current': n === session.i && !(session.done && !session.review) ? 'true' : null, 'aria-label': `${T.question} ${n + 1}, ${names}`, onclick: () => onpick(n) }, String(n + 1))
  }))
}
const mapKey = () => { const T = t(); return keyList(session.done ? [['right', T.kRight], ['wrong', T.kWrong], ['flag', T.kFlag]] : [['done', T.kDone], ['', T.kOpen], ['flag', T.kFlag]]) }
const go = n => { if (n < 0 || n >= session.items.length) return; session.i = n; save(); renderSession(true) }

// The question before or after this one. A review of missed questions skips the right ones.
function near(step) {
  let n = session.i + step
  while (session.missedOnly && session.items[n] && isRight(session.items[n])) n += step
  return session.items[n] ? n : -1
}
const forward = () => go(near(1))
function review(missedOnly) {
  session.review = true; session.missedOnly = missedOnly
  go(missedOnly ? session.items.findIndex(it => !isRight(it)) : 0)
}

function askFinish() {
  const T = t(), open = session.items.filter(it => !it.sel.length).length
  dialog(T.finishAsk, h('p', null, open ? T.finishOpen(open) : T.finishAll), [[T.finish, () => finish(false), true], [T.cancel]])
}
function choose(i) {
  const it = session.items[session.i], q = BY_ID.get(it.id)
  if (session.done) return
  if (q.pick === 1) it.sel = [i]
  else if (it.sel.includes(i)) it.sel = it.sel.filter(x => x !== i)
  else if (it.sel.length < q.pick) it.sel = [...it.sel, i]
  else { const p = document.getElementById('pick'); p.textContent = t().pickFull(q.pick); p.classList.add('full'); return }
  save(); renderSession(false, i)
}
function toggleFlag() { const it = session.items[session.i]; it.flag = !it.flag; save(); renderSession(false, 'flag') }

function renderSession(focus, keep) {
  const T = t()
  if (!session.done && Date.now() >= session.deadline) return finish(true)
  const n = session.i, total = session.items.length, it = session.items[n], q = BY_ID.get(it.id)
  const graded = session.done, last = near(1) < 0
  const toMap = () => { const d = dialog(T.map, [map(k => { d.close(); go(k) }), mapKey()], [!session.done && [T.finish, askFinish, true], [T.close]].filter(Boolean)) }

  const options = h('div', { class: 'opts', role: 'group', 'aria-label': T.question }, it.order.map((oi, pos) => {
    const o = q.options[oi], sel = it.sel.includes(oi)
    const cls = graded ? (o.ok ? 'right' : sel ? 'wrong' : '') : sel ? (oi === keep ? 'sel now' : 'sel') : ''
    const tag = o.ok ? (sel ? T.tagYoursRight : T.tagRight) : sel ? T.tagYours : null
    return h('div', { class: `opt ${cls}` },
      h('button', { type: 'button', id: `opt-${oi}`, disabled: graded, 'aria-pressed': String(sel), onclick: () => { if (!String(getSelection())) choose(oi) } },
        h('span', { class: 'letter' }, LETTERS[pos]), h('span', null, o[lang])),
      graded && h('p', { class: 'why' }, tag && h('b', null, tag), o.why[lang]))
  }))

  const main = h('main', null,
    h('div', { class: 'stem', tabindex: '-1', 'data-focus': true }, h('h1', { class: 'sr' }, `${T.question} ${T.of(n + 1, total)}`),
      q.stem[lang].map(p => h('p', { class: /^(\d\.|•) /.test(p) ? 'item' : null }, p))),
    q.pick > 1 && h('p', { class: 'hint', id: 'pick', role: 'status' }, T.pick(q.pick)),
    graded && h('p', { class: `verdict ${isRight(it) ? 'right' : 'wrong'}`, id: 'verdict', tabindex: '-1' }, !it.sel.length ? T.unanswered : isRight(it) ? T.right : T.wrong),
    options,
    graded && h('p', { class: 'extra' }, h('a', { href: q.ref, target: '_blank', rel: 'noopener noreferrer' }, T.source)))

  const mainButton = (text, onclick, disabled) => h('button', { type: 'button', class: 'btn btn-main', disabled, onclick }, text)
  const primary = session.done ? mainButton(T.next, forward, last)
    : last ? mainButton(T.finish, askFinish) : mainButton(T.next, forward)

  const timer = !session.done && h('span', { class: 'timer', role: 'timer' })
  const y = window.scrollY
  show(h('div', { class: 'session' },
    h('header', { class: 'bar' },
      h('div', { class: 'track', 'aria-hidden': 'true' }, session.items.map((x, k) => h('i', { class: `${stateOf(x)} ${k === n ? 'now' : ''}` }))),
      h('div', { class: 'bar-row' },
        h('span', { class: 'count' }, T.of(n + 1, total)), timer,
        !session.done && h('button', { type: 'button', id: 'flag', class: 'icon-btn', 'aria-pressed': String(it.flag), onclick: toggleFlag }, T.mark),
        h('button', { type: 'button', class: 'icon-btn map-open', onclick: toMap }, T.map),
        session.done
          ? h('button', { type: 'button', class: 'icon-btn', onclick: renderResults }, T.toResults)
          : h('button', { type: 'button', class: 'icon-btn', onclick: () => dialog(T.leaveAsk, h('p', null, T.leaveText), [[T.leave, () => renderHome(), true], [T.cancel]]) }, T.leave))),
    h('div', { class: 'work' }, main,
      h('aside', { class: 'side', 'aria-label': T.map }, map(go), mapKey(),
        !session.done && h('button', { type: 'button', class: 'btn', onclick: askFinish }, T.finish))),
    h('footer', { class: 'nav' }, h('div', { class: 'nav-row' },
      h('button', { type: 'button', class: 'btn', disabled: near(-1) < 0, onclick: () => go(near(-1)) }, T.back),
      primary))), focus)
  if (!focus) { window.scrollTo(0, y); document.getElementById(keep === 'flag' ? 'flag' : `opt-${keep}`)?.focus({ preventScroll: true }) }
  if (timer) {
    const update = () => {
      const ms = session.deadline - Date.now()
      if (ms <= 0) return finish(true)
      timer.textContent = clock(ms); timer.classList.toggle('low', ms < 300000)
    }
    update(); tick = setInterval(update, 1000)
  }
}

// Results
function renderResults() {
  const T = t(), items = session.items, right = items.filter(isRight).length
  const p = pct(right, items.length), ok = p >= PASS
  session.review = false; session.missedOnly = false
  show(h('main', { class: 'home' },
    h('header', { class: 'top' }, h('h1', { tabindex: '-1', 'data-focus': true }, T.results), languageSwitch(renderResults)),
    h('div', { class: 'score' },
      h('div', { class: `num ${ok ? 'right' : 'wrong'}` }, percent(p)),
      session.timeUp && h('p', null, T.timeUp),
      h('p', null, h('strong', null, `${T.scoreText(right, items.length)} ${ok ? T.passYes : T.passNo}`))),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn btn-main', onclick: () => review(false) }, T.reviewAll),
      right < items.length && h('button', { type: 'button', class: 'btn', onclick: () => review(true) }, T.reviewMissed),
      h('button', { type: 'button', class: 'btn', onclick: () => { session = null; save(); renderHome(); window.scrollTo(0, 0) } }, T.home)),
    h('div', { class: 'review' },
      h('section', null, h('h2', null, T.byDomain), h('ul', { class: 'domains' }, Object.keys(DOMAINS).map(d => {
        const own = items.filter(it => BY_ID.get(it.id).domain === d), r = own.filter(isRight).length
        return h('li', null, h('span', null, T.domains[d]), h('span', null, T.of(r, own.length)), h('div', { class: 'meter', 'aria-hidden': 'true' }, own.map((_, k) => h('i', { class: k < r ? 'right' : '' }))))
      }))),
      h('section', null, h('h2', null, T.byQuestion), h('p', null, T.reviewText), map(n => { session.review = true; go(n) }), mapKey()))), true)
}

document.addEventListener('keydown', e => {
  if (!app.querySelector('.session') || document.querySelector('dialog') || e.metaKey || e.ctrlKey || e.altKey) return
  const it = session.items[session.i], k = e.key.toUpperCase()
  const pos = /^[1-6]$/.test(k) ? +k - 1 : k.length === 1 ? LETTERS.indexOf(k) : -1
  if (pos >= 0 && pos < it.order.length) choose(it.order[pos])
  else if (e.key === 'ArrowRight') forward()
  else if (e.key === 'ArrowLeft') go(near(-1))
  else if (k === 'M' && !session.done) toggleFlag()
  else return
  e.preventDefault()
})

session?.done ? renderResults() : renderHome()
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {})
