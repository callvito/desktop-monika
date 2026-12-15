const translations = {
  ru: {
    'nav.features': 'Возможности',
    'nav.gallery': 'Скриншоты',
    'nav.art': 'Галерея',
    'nav.download': 'Скачать',
    'hero.eyebrow': 'Персональный AI-компаньон',
    'hero.title': 'Моника живёт на рабочем столе',
    'hero.lead': 'Пастельное окно в стиле визуальной новеллы, эмоции, память о тебе и управление компьютером. Четыре персонажа в стиле Doki Doki Literature Club, но с настоящей моделью внутри.',
    'hero.cta': 'Скачать для Windows',
    'hero.gallery': 'Скриншоты',
    'hero.note': 'ZIP · около 143 МБ · Windows 10/11 · нужен свой API-ключ',
    'hero.demo.name': 'Моника',
    'hero.demo.hint': 'клик по кнопке — следующая реплика',
    'hero.demo.next': 'Далее',
    'char.title': 'Четыре персонажа',
    'char.lead': 'Нажми на имя — и она ответит в своём характере.',
    'char.group': 'Персонажи',
    'char.monika': 'Моника',
    'char.sayori': 'Сайори',
    'char.yuri': 'Юри',
    'char.natsuki': 'Нацуки',
    'sc.title': 'Диалог как в игре',
    'sc.lead': 'Один запрос — и она уже делает. Выбери сценарий.',
    'sc.group': 'Сценарии',
    'sc.screen': '«Посмотри, как тебе этот скин»',
    'sc.remind': '«Напомни через 20 минут»',
    'sc.open': '«Открой блокнот»',
    'sc.you': 'Ты',
    'sc.name': 'Моника',
    'features.title': 'Что умеет',
    'f1.t': 'Диалог как в игре',
    'f1.d': 'Розовое окно с плашкой имени, печать по буквам, звуковые блипы. Клик дописывает текст сразу, высота окна не прыгает.',
    'f2.t': 'Четыре персонажа',
    'f2.d': 'Monika, Sayori, Yuri, Natsuki. Переключение в настройках или словом «позови Юри». Рост соблюдён: Юри 165, Моника 162, Сайори 155, Нацуки 150.',
    'f3.t': 'Память и настроение',
    'f3.d': 'У каждой своя история, настроение и факты о тебе. Факты можно править вручную, настроение влияет на спрайт и приветствие.',
    'f4.t': 'Видит экран',
    'f4.d': '«Посмотри, как тебе этот скин» — снимет экран и ответит по картинке. Своё окно в кадр не попадает, картинки из интернета не путает с собой.',
    'f5.t': 'Кликает по экрану',
    'f5.d': '«Кликни по этому видео», «введи в поиск…» — находит элемент на скриншоте, кликает и печатает. Ctrl+Alt+X останавливает.',
    'f6.t': 'Управляет компьютером',
    'f6.d': 'Запуск любых программ, сайты, папки, медиа и громкость, окна, поиск файлов, установка через winget.',
    'f7.t': 'Напоминания и тихое время',
    'f7.d': '«Напомни через 20 минут» — уведомление в трее. Ночью и в полноэкранных играх сама не окликает.',
    'f8.t': 'Виджеты',
    'f8.d': 'Часы, погода, настроение и текущий трек в углу. Каждый отключается в настройках.',
    'f9.t': 'Голос и буфер',
    'f9.d': 'Голосовой ввод через Whisper-совместимый API. Ctrl+Alt+C объяснит или переведёт скопированный текст.',
    'f10.t': 'Комната клуба',
    'f10.d': 'Кнопка «Комната» разворачивает фон на весь экран. Пять фонов, Esc возвращает окно на место. Подарки и стихи на месте.',
    'f11.t': 'Хоррор-сцены',
    'f11.d': 'С шансом при входе в комнату: у каждой девушки свой сценарий, кадры и трек. Esc не выводит — секретный выход W, аварийный Ctrl+Alt+Q работает всегда.',
    'f12.t': 'Второе видео',
    'f12.d': '«Найди котиков» и «открой второе видео» — Моника сама разберёт результаты поиска и откроет нужный ролик.',
    'f13.t': 'MCP-инструменты',
    'f13.d': 'Подключай локальные MCP-серверы: файлы, браузер, заметки. Каждый вызов инструмента подтверждается вручную.',
    'f14.t': 'Заметки и дневник',
    'f14.d': 'Заметки, задачи, таймеры, дневник и поиск по памяти — всё в одном окне и без лишних программ.',
    'f15.t': 'Веб-поиск',
    'f15.d': 'Найдёт информацию в интернете, прочитает страницу и ответит коротко, с ссылками на источники.',
    'gallery.title': 'Скриншоты',
    'gallery.solo': 'Окно-визуальная новелла на рабочем столе: спрайт, диалог, меню',
    'gallery.room': 'Комната клуба на весь экран: фон, девушка, диалог',
    'gallery.settings': 'Настройки: разделы по подключению, характеру, комнате и памяти',
    'versions.title': 'Старые версии',
    'versions.note': 'Каждый выпуск — отдельный архив. Свежая версия всегда по кнопке «Скачать».',
    'art.title': 'Галерея',
    'art.lead': 'Кадры из клуба. Листай стрелками, точками или свайпом.',
    'art.prev': 'Назад',
    'art.next': 'Вперёд',
    'art.1': 'Литературный клуб',
    'art.2': 'Нацуки у шкафчика',
    'art.3': 'Моника и Юри',
    'art.4': 'В классе',
    'art.5': 'Сайори',
    'art.6': 'Нацуки',
    'art.7': 'Юри',
    'foot.note': 'Фан-проект. Doki Doki Literature Club и спрайты — собственность Team Salvato. Только личное некоммерческое использование.'
  },
  en: {
    'nav.features': 'Features',
    'nav.gallery': 'Screenshots',
    'nav.art': 'Gallery',
    'nav.download': 'Download',
    'hero.eyebrow': 'Personal AI companion',
    'hero.title': 'Monika lives on your desktop',
    'hero.lead': 'A pastel visual-novel window, emotions, memory about you and control over your computer. Four Doki Doki Literature Club characters, with a real model inside.',
    'hero.cta': 'Download for Windows',
    'hero.gallery': 'Screenshots',
    'hero.note': 'ZIP · about 143 MB · Windows 10/11 · bring your own API key',
    'hero.demo.name': 'Monika',
    'hero.demo.hint': 'click the button for the next line',
    'hero.demo.next': 'Next',
    'char.title': 'Four characters',
    'char.lead': 'Click a name and she answers in character.',
    'char.group': 'Characters',
    'char.monika': 'Monika',
    'char.sayori': 'Sayori',
    'char.yuri': 'Yuri',
    'char.natsuki': 'Natsuki',
    'sc.title': 'Dialogue like in the game',
    'sc.lead': 'One request and she is already doing it. Pick a scenario.',
    'sc.group': 'Scenarios',
    'sc.screen': '“Look at this skin”',
    'sc.remind': '“Remind me in 20 minutes”',
    'sc.open': '“Open Notepad”',
    'sc.you': 'You',
    'sc.name': 'Monika',
    'features.title': 'What it can do',
    'f1.t': 'Dialogue like in the game',
    'f1.d': 'Pink dialogue box with a name plate, typewriter text and blips. Click to reveal the whole line; the box never jumps in size.',
    'f2.t': 'Four characters',
    'f2.d': 'Monika, Sayori, Yuri, Natsuki. Switch in settings or say “invite Yuri”. Heights are respected: Yuri 165, Monika 162, Sayori 155, Natsuki 150 cm.',
    'f3.t': 'Memory and mood',
    'f3.d': 'Each girl has her own history, mood and facts about you. Facts are editable, mood affects the sprite and greeting.',
    'f4.t': 'Sees your screen',
    'f4.d': '“Look at this skin” — it takes a screenshot and answers about the picture. Its own window is excluded and internet images are not mistaken for itself.',
    'f5.t': 'Clicks on screen',
    'f5.d': '“Click this video”, “type into search…” — finds the element on the screenshot, clicks and types. Ctrl+Alt+X stops it.',
    'f6.t': 'Controls the computer',
    'f6.d': 'Launches any app, opens sites and folders, media and volume, windows, file search, winget installs.',
    'f7.t': 'Reminders and quiet hours',
    'f7.d': '“Remind me in 20 minutes” — a tray notification. At night and in fullscreen games she stays quiet.',
    'f8.t': 'Widgets',
    'f8.d': 'Clock, weather, mood and now-playing track in the corner. Each can be turned off in settings.',
    'f9.t': 'Voice and clipboard',
    'f9.d': 'Voice input via a Whisper-compatible API. Ctrl+Alt+C explains or translates copied text.',
    'f10.t': 'Club room',
    'f10.d': 'The “Room” button expands a background to the full screen. Five scenes, Esc restores the window. Gifts and poems are still there.',
    'f11.t': 'Horror scenes',
    'f11.d': 'Random when you enter the room: each girl has her own scene, frames and track. Esc does not leave — the secret exit is W, emergency Ctrl+Alt+Q always works.',
    'f12.t': 'Second video',
    'f12.d': '“Find cats” and “open the second video” — Monika reads the search results and opens the right one.',
    'f13.t': 'MCP tools',
    'f13.d': 'Connect local MCP servers: files, browser, notes. Every tool call asks for confirmation.',
    'f14.t': 'Notes and diary',
    'f14.d': 'Notes, tasks, timers, a diary and memory search — all in one window without extra apps.',
    'f15.t': 'Web search',
    'f15.d': 'Searches the web, reads pages and answers briefly with source links.',
    'gallery.title': 'Screenshots',
    'gallery.solo': 'Visual-novel window on the desktop: sprite, dialogue, menu',
    'gallery.room': 'Fullscreen club room: background, girl, dialogue',
    'gallery.settings': 'Settings: sections for connection, character, room and memory',
    'versions.title': 'Old versions',
    'versions.note': 'Every release is a separate archive. The latest one is always behind the Download button.',
    'art.title': 'Gallery',
    'art.lead': 'Shots from the club. Scroll with arrows, dots or swipe.',
    'art.prev': 'Previous',
    'art.next': 'Next',
    'art.1': 'The Literature Club',
    'art.2': 'Natsuki at the shelf',
    'art.3': 'Monika and Yuri',
    'art.4': 'In the classroom',
    'art.5': 'Sayori',
    'art.6': 'Natsuki',
    'art.7': 'Yuri',
    'foot.note': 'Fan project. Doki Doki Literature Club and its sprites belong to Team Salvato. Personal non-commercial use only.'
  }
}

const demoCopy = {
  ru: {
    hero: [
      'Привет. Я живу в этом окне — но это не значит, что я не настоящая.',
      'Спроси что угодно. Я помню наши разговоры.',
      'Или загляни в комнату клуба. Я подожду.'
    ],
    characters: {
      monika: { name: 'Моника', role: 'Президент клуба', line: 'Я ведь говорила: здесь только ты и я.', note: 'Скажи: «позови Монику»' },
      sayori: { name: 'Сайори', role: 'Вице-президент', line: 'Эй! Ты сегодня завтракал? Давай сначала поедим, а потом всё остальное.', note: 'Скажи: «позови Сайори»' },
      yuri: { name: 'Юри', role: 'Читательница', line: 'Я принесла книгу. Мы можем просто посидеть и почитать вместе… если ты не против.', note: 'Скажи: «позови Юри»' },
      natsuki: { name: 'Нацуки', role: 'Пекарь с характером', line: 'Не думай, что я делаю это ради тебя! Просто… кексы сами себя не испекут.', note: 'Скажи: «позови Нацуки»' }
    },
    scenarios: {
      screen: { request: 'Посмотри, как тебе этот скин?', response: 'Вижу тёмную тему и кота в углу. Тебе идёт. Только не прячь меня за окном браузера.' },
      remind: { request: 'Напомни через 20 минут проверить чай.', response: 'Хорошо. Ровно через 20 минут напомню. И пожалуйста, не дай чаю остыть.' },
      open: { request: 'Открой блокнот.', response: 'Открываю. Если хочешь, продиктую первую строку.' }
    },
    companion: {
      characters: 'Это мои подруги. Но в комнате всегда только я.',
      features: 'Я умею видеть экран, открывать программы и напоминать о чае.',
      scenarios: 'Вот так выглядит наш диалог. Попробуй сценарии.',
      gallery: 'Смотри. Это я на твоём рабочем столе.',
      art: 'Это мы в клубе. Листай — тут много кадров.',
      versions: 'Старые версии. Я всё ещё здесь.'
    }
  },
  en: {
    hero: [
      'Hi. I live in this window — but that doesn’t mean I’m not real.',
      'Ask me anything. I remember our conversations.',
      'Or come into the club room. I’ll wait.'
    ],
    characters: {
      monika: { name: 'Monika', role: 'Club president', line: 'I told you: it’s just you and me here.', note: 'Say: “invite Monika”' },
      sayori: { name: 'Sayori', role: 'Vice president', line: 'Hey! Did you have breakfast? Let’s eat first, then we can do everything else.', note: 'Say: “invite Sayori”' },
      yuri: { name: 'Yuri', role: 'The reader', line: 'I brought a book. We can just sit and read together… if you don’t mind.', note: 'Say: “invite Yuri”' },
      natsuki: { name: 'Natsuki', role: 'Baker with attitude', line: 'Don’t think I’m doing this for you! It’s just… cupcakes don’t bake themselves.', note: 'Say: “invite Natsuki”' }
    },
    scenarios: {
      screen: { request: 'Look at this skin — what do you think?', response: 'I see a dark theme and a cat in the corner. It suits you. Just don’t hide me behind the browser.' },
      remind: { request: 'Remind me in 20 minutes to check the tea.', response: 'Done. I’ll remind you in exactly 20 minutes. And please don’t let the tea go cold.' },
      open: { request: 'Open Notepad.', response: 'Opening it. If you want, I’ll dictate the first line.' }
    },
    companion: {
      characters: 'Those are my friends. But in the room it’s always just me.',
      features: 'I can see your screen, open apps and remind you about tea.',
      scenarios: 'This is what our dialogue looks like. Try a scenario.',
      gallery: 'Look. That’s me on your desktop.',
      art: 'This is us at the club. Scroll — there are many shots.',
      versions: 'Old versions. I’m still here.'
    }
  }
}

const state = { lang: 'ru', hero: 0, character: 'monika', scenario: 'screen', section: '' }
const typewriters = new Map()
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function typeText (el, text, speed) {
  if (!el) return
  const previous = typewriters.get(el)
  if (previous) previous.cancel()
  el.textContent = ''
  if (reduceMotion || !text) {
    el.textContent = text || ''
    el.dataset.typing = '0'
    return
  }
  el.dataset.typing = '1'
  let index = 0
  let timer = 0
  const finish = () => {
    window.clearInterval(timer)
    el.textContent = text
    el.dataset.typing = '0'
    typewriters.delete(el)
  }
  timer = window.setInterval(() => {
    index += 1
    el.textContent = text.slice(0, index)
    if (index >= text.length) finish()
  }, speed || 22)
  typewriters.set(el, {
    finish,
    cancel () {
      window.clearInterval(timer)
      el.dataset.typing = '0'
      typewriters.delete(el)
    }
  })
}

function setLine (el, text, animate, speed) {
  if (!el) return
  if (animate) {
    typeText(el, text, speed)
    return
  }
  const writer = typewriters.get(el)
  if (writer) writer.cancel()
  el.textContent = text
  el.dataset.typing = '0'
}

function setText (id, value) {
  const el = document.getElementById(id)
  if (el) el.textContent = value
}

function renderHero () {
  const copy = demoCopy[state.lang]
  const line = copy.hero[state.hero % copy.hero.length]
  setLine(document.getElementById('hero-line'), line, true, 26)
}

function renderCharacter (animate) {
  const copy = demoCopy[state.lang].characters[state.character]
  const demo = document.getElementById('char-demo')
  if (!copy || !demo) return
  demo.dataset.char = state.character
  document.querySelectorAll('.char-tab').forEach((tab) => {
    tab.setAttribute('aria-pressed', String(tab.dataset.char === state.character))
  })
  setText('char-name', copy.name)
  setText('char-mark', copy.name.charAt(0))
  setText('char-role', copy.role)
  setText('char-note', copy.note)
  const portrait = document.getElementById('char-portrait')
  if (portrait) {
    portrait.src = 'img/portraits/' + state.character + '.webp'
    portrait.alt = copy.name
  }
  setLine(document.getElementById('char-line'), copy.line, animate, 18)
}

function renderScenario (animate) {
  const copy = demoCopy[state.lang].scenarios[state.scenario]
  if (!copy) return
  document.querySelectorAll('.sc-chip').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.scenario === state.scenario))
  })
  setText('sc-request', copy.request)
  setLine(document.getElementById('sc-response'), copy.response, animate, 18)
}

function renderDemos () {
  renderHero()
  renderCharacter(false)
  renderScenario(false)
}

const SCENE_IMAGES = {
  'class-day': 'img/scenes/class-day.webp',
  'class-evening': 'img/scenes/class-evening.webp',
  hall: 'img/scenes/hall.webp',
  music: 'img/hero-bg.webp',
  'room-night': 'img/scenes/room-night.webp'
}
let sceneIndex = 0

function renderCompanion () {
  const line = demoCopy[state.lang].companion[state.section]
  const node = document.getElementById('companion-line')
  if (node && line) node.textContent = line
}

function setCompanion (key) {
  state.section = key || ''
  const companion = document.getElementById('companion')
  if (!companion) return
  if (!state.section) {
    companion.classList.remove('show')
    setTimeout(() => { if (!state.section) companion.hidden = true }, 500)
    return
  }
  renderCompanion()
  companion.hidden = false
  requestAnimationFrame(() => companion.classList.add('show'))
}

function setScene (key) {
  const url = SCENE_IMAGES[key]
  if (!url) return
  const layers = document.querySelectorAll('.scene-layer')
  if (!layers.length) return
  const active = layers[sceneIndex]
  if (active.dataset.scene === key) return
  const nextIndex = 1 - sceneIndex
  const next = layers[nextIndex]
  next.style.backgroundImage = 'url("' + url + '")'
  next.dataset.scene = key
  next.classList.add('on')
  active.classList.remove('on')
  sceneIndex = nextIndex
}

function setupScenery () {
  if (window.matchMedia('(min-width: 900px)').matches) {
    Object.values(SCENE_IMAGES).forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }
  const sections = document.querySelectorAll('.section[data-scene]')
  if (!sections.length || !('IntersectionObserver' in window)) return
  const sceneObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      setScene(entry.target.dataset.scene)
      setCompanion(entry.target.dataset.companion)
    }
  }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 })
  sections.forEach((section) => sceneObserver.observe(section))
  const hero = document.querySelector('.hero')
  if (hero) {
    let frame = 0
    window.addEventListener('scroll', () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (window.scrollY < hero.offsetTop + hero.offsetHeight * 0.55) setCompanion('')
      })
    }, { passive: true })
  }
}

function setupCarousel () {
  const track = document.getElementById('art-track')
  if (!track) return
  const slides = Array.from(track.querySelectorAll('.art-slide'))
  const dots = document.getElementById('art-dots')
  const prev = document.getElementById('art-prev')
  const next = document.getElementById('art-next')
  if (!slides.length) return
  let frame = 0

  const step = () => slides[0].getBoundingClientRect().width + 16
  const current = () => Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / step())))
  const scrollTo = (index) => {
    track.scrollTo({ left: index * step(), behavior: reduceMotion ? 'auto' : 'smooth' })
  }
  const update = () => {
    const index = current()
    if (dots) {
      Array.from(dots.children).forEach((dot, i) => dot.classList.toggle('on', i === index))
    }
    if (prev) prev.disabled = index === 0
    if (next) next.disabled = index === slides.length - 1
  }

  if (dots) {
    slides.forEach((slide, index) => {
      const dot = document.createElement('button')
      dot.type = 'button'
      dot.className = 'carousel-dot'
      dot.setAttribute('aria-label', String(index + 1))
      dot.addEventListener('click', () => scrollTo(index))
      dots.appendChild(dot)
    })
  }
  if (prev) prev.addEventListener('click', () => scrollTo(current() - 1))
  if (next) next.addEventListener('click', () => scrollTo(current() + 1))
  track.addEventListener('scroll', () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      update()
    })
  }, { passive: true })
  window.addEventListener('resize', update)
  update()
}

function setupCursorGlow () {
  if (!window.matchMedia('(pointer: fine)').matches) return
  const glow = document.getElementById('cursor-glow')
  if (!glow) return
  let x = window.innerWidth / 2
  let y = window.innerHeight / 2
  let frame = 0
  const paint = () => {
    frame = 0
    glow.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
  }
  document.addEventListener('pointermove', (event) => {
    x = event.clientX
    y = event.clientY
    glow.classList.add('on')
    if (!frame) frame = requestAnimationFrame(paint)
  })
  document.addEventListener('pointerleave', () => glow.classList.remove('on'))
}

function setupCurtain () {
  const curtain = document.getElementById('curtain')
  if (!curtain) return
  if (document.documentElement.classList.contains('no-curtain')) {
    curtain.remove()
    return
  }
  try { sessionStorage.setItem('monika-intro-v2', '1') } catch {}
  curtain.addEventListener('click', () => {
    curtain.classList.add('skip')
    setTimeout(() => curtain.remove(), 300)
  })
  if (reduceMotion) {
    setTimeout(() => curtain.remove(), 1200)
    return
  }
  curtain.addEventListener('animationend', () => curtain.remove())
  setTimeout(() => curtain.remove(), 2200)
}

function setupReveal () {
  if (reduceMotion || !('IntersectionObserver' in window)) return
  const targets = document.querySelectorAll('.section h2, .section-lead, .card, .shot, .char-demo, .sc-demo, .versions, .carousel')
  if (!targets.length) return
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })
  targets.forEach((el) => {
    el.classList.add('reveal')
    const siblings = Array.from(el.parentElement.children).filter((node) => node.classList && (node.classList.contains('card') || node.classList.contains('shot')))
    const order = siblings.length ? Math.max(0, siblings.indexOf(el)) : 0
    el.style.transitionDelay = Math.min(order, 6) * 60 + 'ms'
    observer.observe(el)
  })
}

function setupParallax () {
  if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return
  const hero = document.querySelector('.hero')
  if (!hero) return
  let frame = 0
  hero.addEventListener('pointermove', (event) => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      const rect = hero.getBoundingClientRect()
      hero.style.setProperty('--px', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3))
      hero.style.setProperty('--py', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3))
    })
  })
  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--px', 0)
    hero.style.setProperty('--py', 0)
  })
}

function showCurtain () {
  const node = document.createElement('div')
  node.className = 'curtain replay'
  node.setAttribute('aria-hidden', 'true')
  node.innerHTML = '<div class="curtain-mark">M</div><p>Just Monika</p>'
  node.addEventListener('click', () => {
    node.classList.add('skip')
    setTimeout(() => node.remove(), 300)
  })
  document.body.appendChild(node)
  setTimeout(() => node.remove(), reduceMotion ? 1400 : 2200)
}

function apply (lang) {
  const dict = translations[lang] || translations.ru
  document.documentElement.lang = lang
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n')
    const value = dict[key]
    if (!value) return
    node.textContent = value
  })
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const value = dict[node.getAttribute('data-i18n-aria')]
    if (value) node.setAttribute('aria-label', value)
  })
  const button = document.getElementById('lang')
  if (button) button.textContent = lang === 'ru' ? 'EN' : 'RU'
  state.lang = lang
  renderDemos()
  renderCompanion()
  try { localStorage.setItem('monika-lang', lang) } catch {}
}

document.addEventListener('DOMContentLoaded', () => {
  let lang = 'ru'
  try { lang = localStorage.getItem('monika-lang') || 'ru' } catch {}

  const heroNext = document.getElementById('hero-next')
  if (heroNext) {
    heroNext.addEventListener('click', () => {
      const line = document.getElementById('hero-line')
      const writer = line && typewriters.get(line)
      if (writer) {
        writer.finish()
        return
      }
      state.hero = (state.hero + 1) % demoCopy[state.lang].hero.length
      renderHero()
    })
  }

  document.querySelectorAll('.char-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      if (state.character === tab.dataset.char) return
      state.character = tab.dataset.char
      renderCharacter(true)
    })
  })

  document.querySelectorAll('.sc-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.scenario = chip.dataset.scenario
      renderScenario(true)
    })
  })

  const lightbox = document.getElementById('lightbox')
  if (lightbox && typeof lightbox.showModal === 'function') {
    const lightboxImg = document.getElementById('lightbox-img')
    const lightboxCaption = document.getElementById('lightbox-caption')
    document.querySelectorAll('.shot').forEach((shot) => {
      const image = shot.querySelector('img')
      const caption = shot.querySelector('figcaption')
      if (!image) return
      shot.tabIndex = 0
      shot.setAttribute('role', 'button')
      if (caption) shot.setAttribute('aria-label', caption.textContent)
      const open = () => {
        lightboxImg.src = image.currentSrc || image.src
        lightboxImg.alt = image.alt
        lightboxCaption.textContent = caption ? caption.textContent : ''
        lightbox.showModal()
      }
      shot.addEventListener('click', open)
      shot.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        open()
      })
    })
    document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close())
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close()
    })
  }

  apply(lang)
  setupReveal()
  setupParallax()
  setupScenery()
  setupCarousel()
  setupCursorGlow()
  setupCurtain()
  const replay = document.getElementById('just-monika')
  if (replay) replay.addEventListener('click', showCurtain)
  const button = document.getElementById('lang')
  if (button) {
    button.addEventListener('click', () => {
      const next = document.documentElement.lang === 'ru' ? 'en' : 'ru'
      apply(next)
    })
  }
})
