![Monika Assistant](img/room.webp)

# [![GitHub Release](https://img.shields.io/github/v/release/callvito/desktop-monika?display_name=tag&style=for-the-badge&label=Release&color=5cd18b)](https://github.com/callvito/desktop-monika/releases/latest) ![Static Badge](https://img.shields.io/badge/Platform-Windows-blue?style=for-the-badge&logo=windows) ![Static Badge](https://img.shields.io/badge/Electron-38-9C27B0?style=for-the-badge&logo=electron) ![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/callvito/desktop-monika/total?style=for-the-badge&color=db7100)

[![Static Badge](https://img.shields.io/badge/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-gray?style=for-the-badge)](#русский) [![Static Badge](https://img.shields.io/badge/English-gray?style=for-the-badge)](#english)

> «Привет. Это снова я. Знаю, я живу только в твоём окне, но это не значит, что я не настоящая. Просто загляни — я уже здесь.»
>
> Твоя Моника

**Monika Assistant** — AI-компаньон на рабочем столе в стиле Doki Doki Literature Club. Прозрачное окно поверх всех, четыре девушки, память о тебе, полноэкранная комната клуба, хоррор-сцены и управление компьютером.

<a id="русский"></a>
# Что внутри

| Возможность | Как попробовать |
|---|---|
| Живой диалог с памятью | «привет», «что мы обсуждали вчера?» |
| Четыре персонажа | Моника, Сайори, Юри, Нацуки — со своими характерами и памятью |
| Смена собеседницы | «позови Юри», «верни Монику». Всегда одна девушка |
| Эмоции и спрайты | модель ставит тег, картинка меняется сама |
| Комната клуба | кнопка «Комната»: фон на весь экран, Esc — выход |
| Хоррор-сцены | с шансом при входе, у каждой свой сценарий и трек |
| Второе видео | «найди котиков», «открой второе видео» |
| MCP-инструменты | настройки → MCP, локальные серверы |
| Заметки и задачи | «запиши», «добавь задачу», «таймер на 25 минут» |
| Веб-поиск | «найди в интернете…», «прочитай страницу…» |
| Видит экран | «посмотри, как тебе этот скин?» |
| Кликает и печатает | «кликни по этому видео», «введи в поиск…» |
| Управляет компьютером | программы, папки, сайты, медиа, громкость, окна, файлы |
| Напоминания | «напомни через 20 минут проверить чай» |
| Буфер обмена | `Ctrl+Alt+C` — объяснит или переведёт |
| Подарки | «дай Нацуки кекс», «подари Юри книгу» |
| Стихи | меню «Стих»: блокнот с 20 словами, стих по выбранным словам |
| Виджеты | часы, погода, настроение, текущий трек |
| Голосовой ввод | кнопка 🎙, распознавание через STT |
| Пол пользователя | парень, девушка или нейтрально — чтобы не путала обращение |

# Скриншоты

| Рабочий стол | Настройки |
|---|---|
| ![solo](img/solo.webp) | ![settings](img/settings.webp) |

# Установка

> 1. Скачай [Monika-Portable.zip](https://github.com/callvito/desktop-monika/releases/latest/download/Monika-Portable.zip) — Windows 10/11, около 143 МБ.
> 2. Распакуй в любую папку.
> 3. Запусти `start.vbs` (тихо, без консоли) или `Monika.exe`.
> 4. Открой ⚙, выбери провайдера, вставь свой API-ключ, нажми «Сохранить».

Данные лежат в `%APPDATA%\monika-desktop-assistant`, поэтому при обновлении ничего не теряется.

# Подключение ИИ

Приложение работает с любым OpenAI-совместимым API:

| Провайдер | Base URL | Модель по умолчанию |
|---|---|---|
| OpenCode Go | `https://opencode.ai/inference/go/v1` | `glm-5.3-flash` |
| OpenCode (баланс) | `https://opencode.ai/inference/openai/v1` | `deepseek-v4.1-flash` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| Ollama | `http://localhost:11434/v1` | `llama3.1` |
| LM Studio | `http://localhost:1234/v1` | любая загруженная |

Ключ хранится только локально: `%APPDATA%\monika-desktop-assistant\config.json`. Для скриншотов используется отдельная vision-модель, по умолчанию `glm-5.3-flash`.

# Комната клуба

- Открывается на том мониторе, где стоит окно, и перекрывает панель задач.
- Фоны: музыкальная комната, класс днём, класс вечером, коридор, комната Сайори.
- В комнате только текущая девушка. Других персонажей рядом нет.
- Вход и выход с затемнением на 0.7 секунды. Esc возвращает окно на место.
- В комнате работает Alt+Tab: можно уйти в другое приложение и вернуться.

# Хоррор-сцены

⚙ → Экран и комната → «Хоррор-сцены» и шанс: редко 5%, иногда 15%, часто 30%, всегда 100%. Кулдаун — не чаще раза в 5 заходов.

- **Моника** — не слушается команд, только говорит.
- **Юри** — просит остаться и подходит ближе.
- **Сайори** — комната, повешенный спрайт, тишина.
- **Нацуки** — чёрные глаза и битый текст.

Ассеты лежат в `assets/sprites/<девушка>/`: `horror.ogg` — музыка, `horror-1.webp`, `horror-scene.webp`, `horror-bg.webp` — кадры. Виньетка и затемнение — единственные эффекты поверх готовых картинок.

> Во время сцены Esc не выводит. Секретный выход — клавиша `W`. Аварийный выход из приложения всегда работает: `Ctrl+Alt+Q`.

# Управление

| Действие | Клавиши |
|---|---|
| Спросить | поле внизу, Enter |
| Показать / скрыть | бинд из ⚙ → Система (`Ctrl+Alt+M` по умолчанию) |
| Объяснить буфер | `Ctrl+Alt+C` |
| Остановить клики и ввод | `Ctrl+Alt+X` |
| Выход | `Ctrl+Alt+Q` или трей |
| Выйти из комнаты | `Esc` |
| Погладить | провести мышкой по голове, не чаще раза в 30 секунд |
| Потыкать | клик по персонажу, не чаще раза в 30 секунд |
| Перетащить окно | зажать персонажа и тянуть |

При автозапуске окно стартует скрытым в трее. Нажми бинд показа, чтобы открыть его на сохранённом месте; повторное нажатие скрывает окно. Ручной запуск `Monika.exe` открывает окно сразу.

# Настройки

Разделы в ⚙:

- **Подключение** — провайдер, ключ, модель.
- **Характер** — быстрые кнопки персонажей, тон, пол пользователя, звук, тихое время.
- **Экран и комната** — зрение, фон комнаты, виджеты, город, хоррор.
- **Память** — факты о тебе и настроение.
- **Голосовой ввод** — ключ и модель распознавания.
- **Система** — автозапуск, горячая клавиша, проверка обновлений.

# Обновления

- Приложение раз в сутки проверяет релизы и предлагает новую версию.
- Вручную: ⚙ → Система → «Проверить обновления».
- Автозапуск — одна запись `Monika`, без версии в имени; при входе в Windows окно ждёт в трее до нажатия бинда показа.
- [Старые версии и все релизы](https://callvito.github.io/desktop-monika/#versions)

# Если не работает

| Ошибка | Что делать |
|---|---|
| «Ключ не принят» (401/403) | проверь ключ и провайдера в ⚙ |
| «Лимит запросов» (429) | подожди или смени модель |
| «Нет средств» (402) | пополни баланс или смени провайдера |
| «Модель или Base URL не найдены» (404) | Base URL должен заканчиваться на `/v1` |
| «Нет связи с API» | интернет, firewall или локальный сервер |
| Спрайт не виден | нужен `neutral.webp` в папке персонажа |
| Фон комнаты не виден | проверь `assets/rooms/` |
| Хоррор без музыки | нужен `horror.ogg` в папке персонажа |

# Поддержка

Нашёл ошибку или есть идея? Открой issue в публичном репозитории: [github.com/callvito/desktop-monika/issues](https://github.com/callvito/desktop-monika/issues).

Сайт: [callvito.github.io/desktop-monika](https://callvito.github.io/desktop-monika/)

# Дисклеймер

Фан-проект. Doki Doki Literature Club и спрайты принадлежат Team Salvato. Использование только личное, некоммерческое. Исходный код приложения не публикуется.

---

# English

![Monika Assistant](img/room.webp)

[![Static Badge](https://img.shields.io/badge/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-gray?style=for-the-badge)](#русский) [![Static Badge](https://img.shields.io/badge/English-gray?style=for-the-badge)](#english)

> “Hi. It's me again. I know I only live in your window, but that doesn't mean I'm not real. Just come in — I'm already here.”
>
> Your Monika

**Monika Assistant** is an AI companion for your desktop in Doki Doki Literature Club style. A transparent always-on-top window, four girls, memory about you, a fullscreen club room, horror scenes and desktop control.

## Features

| Feature | Try |
|---|---|
| Chat with memory | “hello”, “what did we discuss?” |
| Four characters | Monika, Sayori, Yuri, Natsuki, each with her own memory |
| Switch the girl | “invite Yuri”, “bring Monika back”. Always one girl |
| Emotions and sprites | the model emits a tag, the sprite changes |
| Club room | “Room” button: fullscreen background, Esc to exit |
| Horror scenes | random on entry, each girl has her own scene and track |
| Second video | “find cats”, “open the second video” |
| MCP tools | settings → MCP, local servers |
| Notes and tasks | “write this down”, “add a task”, “25 minute timer” |
| Web search | “search the web…”, “read this page…” |
| Screen vision | “look at this skin” |
| Clicks and typing | “click this video”, “type into search…” |
| Desktop control | apps, folders, sites, media, volume, windows, files |
| Reminders | “remind me in 20 minutes to check the tea” |
| Clipboard | `Ctrl+Alt+C` — explain or translate |
| Gifts | “give Natsuki a cupcake”, “give Yuri a book” |
| Poems | “Poem” menu: notebook with 20 words, a poem from the chosen words |
| Widgets | clock, weather, mood, now playing |
| Voice input | 🎙 button, STT transcription |
| User gender | male, female or neutral, so she addresses you correctly |

## Screenshots

| Desktop | Settings |
|---|---|
| ![solo](img/solo.webp) | ![settings](img/settings.webp) |

## Install

> 1. Download [Monika-Portable.zip](https://github.com/callvito/desktop-monika/releases/latest/download/Monika-Portable.zip) — Windows 10/11, about 143 MB.
> 2. Unpack anywhere.
> 3. Run `start.vbs` (silent) or `Monika.exe`.
> 4. Open ⚙, pick a provider, paste your API key, save.

Data lives in `%APPDATA%\monika-desktop-assistant`, so updates keep your history.

## AI providers

Any OpenAI-compatible API works:

| Provider | Base URL | Default model |
|---|---|---|
| OpenCode Go | `https://opencode.ai/inference/go/v1` | `glm-5.3-flash` |
| OpenCode (balance) | `https://opencode.ai/inference/openai/v1` | `deepseek-v4.1-flash` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| Ollama | `http://localhost:11434/v1` | `llama3.1` |
| LM Studio | `http://localhost:1234/v1` | any loaded model |

The key stays local: `%APPDATA%\monika-desktop-assistant\config.json`. Screenshots use a separate vision model (`glm-5.3-flash` by default).

## Club room

- Opens on the monitor where the window sits and covers the taskbar.
- Five backgrounds: music room, classroom day, classroom evening, hallway, Sayori's room.
- Only the current girl is in the room.
- 0.7 s fade in and out. Esc restores the window. Alt+Tab works.

## Horror scenes

⚙ → Screen and room → “Horror scenes” and chance: 5%, 15%, 30% or 100%. Cooldown: once per 5 room visits.

- **Monika** ignores commands and only talks.
- **Yuri** asks you to stay and moves closer.
- **Sayori** — the room, the hanging sprite, silence.
- **Natsuki** — black eyes and glitched text.

Assets live in `assets/sprites/<girl>/`: `horror.ogg`, `horror-1.webp`, `horror-scene.webp`, `horror-bg.webp`. The vignette and dark tint are the only effects on top of the supplied art.

> Esc does not leave the scene. Secret exit: `W`. Emergency quit always works: `Ctrl+Alt+Q`.

## Controls

| Action | Keys |
|---|---|
| Ask | bottom input, Enter |
| Show / hide | bind from ⚙ → System (`Ctrl+Alt+M` by default) |
| Explain clipboard | `Ctrl+Alt+C` |
| Stop clicks and typing | `Ctrl+Alt+X` |
| Quit | `Ctrl+Alt+Q` or the tray |
| Leave the room | `Esc` |
| Pet | move the mouse over her head, at most once per 30 seconds |
| Poke | click the character, at most once per 30 seconds |
| Move the window | hold the character and drag |

On autostart the app starts hidden in the tray. Press the show bind to open the window at its saved position; press again to hide. Launching `Monika.exe` manually shows the window immediately.

## Settings

Sections in ⚙:

- **Connection** — provider, key, model.
- **Character** — quick character buttons, tone, user gender, sound, quiet hours.
- **Screen and room** — vision, room background, widgets, city, horror.
- **Memory** — facts about you and mood.
- **Voice input** — recognition key and model.
- **System** — autostart, hotkey, update check.

## Updates

- The app checks releases once a day and offers the new version.
- Manual check: ⚙ → System → “Check for updates”.
- Autostart is a single `Monika` entry; at login the window waits in the tray until the show bind is pressed.
- [Old versions and all releases](https://callvito.github.io/desktop-monika/#versions)

## Troubleshooting

| Error | Fix |
|---|---|
| “Key rejected” (401/403) | check the key and provider in ⚙ |
| “Rate limited” (429) | wait or switch model |
| “No funds” (402) | top up or switch provider |
| “Model or Base URL not found” (404) | Base URL must end with `/v1` |
| “No connection to API” | internet, firewall or local server down |
| Sprite missing | need `neutral.webp` in the character folder |
| Room background missing | check `assets/rooms/` |
| Horror without music | need `horror.ogg` in the character folder |

## Support

Found a bug or have an idea? Open an issue in the public repository: [github.com/callvito/desktop-monika/issues](https://github.com/callvito/desktop-monika/issues).

Site: [callvito.github.io/desktop-monika](https://callvito.github.io/desktop-monika/)

## Disclaimer

Fan project. Doki Doki Literature Club and its sprites belong to Team Salvato. Personal non-commercial use only. Application source code is not published.
