const translations = {
  ru: {
    'nav.features': 'Возможности',
    'nav.gallery': 'Скриншоты',
    'nav.install': 'Установка',
    'nav.download': 'Скачать',
    'hero.eyebrow': 'Персональный AI-компаньон',
    'hero.title': 'Моника живёт на рабочем столе',
    'hero.lead': 'Прозрачное окно поверх всех, эмоции, память о тебе и управление компьютером. Четыре персонажа в стиле Doki Doki Literature Club, но с настоящей моделью внутри.',
    'hero.cta': 'Скачать для Windows',
    'hero.install': 'Как установить',
    'hero.note': 'ZIP · около 160 МБ · Windows 10/11 · нужен свой API-ключ',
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
    'gallery.title': 'Скриншоты',
    'gallery.solo': 'Окно на рабочем столе: спрайт, диалог, виджеты',
    'gallery.room': 'Комната клуба на весь экран: фон, девушка, диалог',
    'gallery.settings': 'Настройки: разделы по подключению, характеру, комнате и памяти',
    'versions.title': 'Старые версии',
    'versions.note': 'Каждый выпуск — отдельный архив. Свежая версия всегда по кнопке «Скачать».',
    'install.title': 'Установка',
    'i1.t': 'Node.js 18+',
    'i1.d': 'Проверь: <code>node --version</code>',
    'i2.t': 'Зависимости',
    'i3.t': 'Запуск',
    'i3.d': 'Двойной клик <code>start.vbs</code> — тихо, без консоли.',
    'i4.t': 'API-ключ',
    'i4.d': '⚙ → провайдер (OpenCode Go, DeepSeek, Ollama) → ключ → «Сохранить».',
    'foot.note': 'Фан-проект. Doki Doki Literature Club и спрайты — собственность Team Salvato. Только личное некоммерческое использование.'
  },
  en: {
    'nav.features': 'Features',
    'nav.gallery': 'Screenshots',
    'nav.install': 'Install',
    'nav.download': 'Download',
    'hero.eyebrow': 'Personal AI companion',
    'hero.title': 'Monika lives on your desktop',
    'hero.lead': 'A transparent always-on-top window, emotions, memory about you and control over your computer. Four Doki Doki Literature Club characters, with a real model inside.',
    'hero.cta': 'Download for Windows',
    'hero.install': 'How to install',
    'hero.note': 'ZIP · about 160 MB · Windows 10/11 · bring your own API key',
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
    'gallery.title': 'Screenshots',
    'gallery.solo': 'Desktop window: sprite, dialogue, widgets',
    'gallery.room': 'Fullscreen club room: background, girl, dialogue',
    'gallery.settings': 'Settings: sections for connection, character, room and memory',
    'versions.title': 'Old versions',
    'versions.note': 'Every release is a separate archive. The latest one is always behind the Download button.',
    'install.title': 'Install',
    'i1.t': 'Node.js 18+',
    'i1.d': 'Check: <code>node --version</code>',
    'i2.t': 'Dependencies',
    'i3.t': 'Launch',
    'i3.d': 'Double-click <code>start.vbs</code> — silent, no console.',
    'i4.t': 'API key',
    'i4.d': '⚙ → provider (OpenCode Go, DeepSeek, Ollama) → key → Save.',
    'foot.note': 'Fan project. Doki Doki Literature Club and its sprites belong to Team Salvato. Personal non-commercial use only.'
  }
}

const htmlKeys = new Set(['i1.d', 'i3.d', 'i4.d'])

function apply (lang) {
  const dict = translations[lang] || translations.ru
  document.documentElement.lang = lang
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n')
    const value = dict[key]
    if (!value) return
    if (htmlKeys.has(key)) node.innerHTML = value
    else node.textContent = value
  })
  const button = document.getElementById('lang')
  if (button) button.textContent = lang === 'ru' ? 'EN' : 'RU'
  try { localStorage.setItem('monika-lang', lang) } catch {}
}

document.addEventListener('DOMContentLoaded', () => {
  let lang = 'ru'
  try { lang = localStorage.getItem('monika-lang') || 'ru' } catch {}
  apply(lang)
  const button = document.getElementById('lang')
  if (button) {
    button.addEventListener('click', () => {
      const next = document.documentElement.lang === 'ru' ? 'en' : 'ru'
      apply(next)
    })
  }
})
