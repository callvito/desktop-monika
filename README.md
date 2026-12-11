# Monika Assistant

**Русский** · [English](#english)

AI-компаньон на рабочем столе в стиле Doki Doki Literature Club: прозрачное окно поверх всех, четыре персонажа, эмоции, память, зрение экрана и управление компьютером.

![Monika Assistant](img/solo.png)

## Скачать

- [Monika-Portable.zip](https://github.com/callvito/desktop-monika/releases/latest/download/Monika-Portable.zip) — Windows 10/11, около 133 МБ.
- Распакуй и запусти `start.vbs` (тихо) или `Monika.exe`.
- Нужен свой ключ OpenAI-совместимого провайдера: OpenCode Go, DeepSeek, Ollama или LM Studio.

Сайт: [callvito.github.io/desktop-monika](https://callvito.github.io/desktop-monika/)

Старые версии: [callvito.github.io/desktop-monika/#versions](https://callvito.github.io/desktop-monika/#versions)

## Что умеет

| Возможность | Как попробовать |
|-------------|-----------------|
| Диалог с памятью | «привет», «что мы обсуждали?» |
| Четыре персонажа | ⚙ → Персонаж, или «позови Юри» |
| Эмоции и спрайты | модель ставит тег, картинка меняется сама |
| Видит экран | «посмотри, как тебе этот скин?» |
| Кликает и печатает | «кликни по этому видео», «введи в поиск…» |
| Запуск программ | «открой блокнот», «запусти фортнайт» |
| Медиа и громкость | «поставь на паузу», «потише» |
| Окна | «сверни всё», «переключись на Chrome» |
| Файлы | «найди курсовую», перетащи файл на окно |
| Напоминания | «напомни через 20 минут проверить чай» |
| Буфер обмена | `Ctrl+Alt+C` — объяснит или переведёт |
| Комната клуба | кнопка «Комната»: фон на весь экран, Esc — выход |
| Обращение по полу | выбор «парень / девушка / не указывать» в настройках |
| Стихи | меню «Стих», после — оценка |
| Виджеты | часы, погода, настроение, текущий трек |

## Управление

| Действие | Клавиши |
|----------|---------|
| Спросить | поле внизу, Enter |
| Показать / скрыть | `Ctrl+Alt+M` (если занято — `Ctrl+Alt+Shift+M`), меняется в ⚙ |
| Объяснить буфер | `Ctrl+Alt+C` |
| Остановить клики и ввод | `Ctrl+Alt+X` |
| Выход | `Ctrl+Alt+Q` или ✕ |
| Погладить | провести мышкой по голове |

Окно всегда поверх, не занимает панель задач, при запуске живёт в трее.

## Провайдеры

| Провайдер | Base URL | Модель по умолчанию |
|-----------|----------|---------------------|
| OpenCode Go | `https://opencode.ai/inference/go/v1` | `glm-5.3-flash` |
| OpenCode (баланс) | `https://opencode.ai/inference/openai/v1` | `deepseek-v4.1-flash` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| Ollama | `http://localhost:11434/v1` | `llama3.1` |
| LM Studio | `http://localhost:1234/v1` | любая загруженная |

Ключ хранится только локально: `%APPDATA%\monika-desktop-assistant\config.json`.

## Обновления

- Приложение раз в сутки проверяет релизы и предлагает скачать новую версию.
- Вручную: ⚙ → «Проверить обновления».
- Данные при обновлении не теряются.

## Если не работает

| Ошибка | Что делать |
|--------|-----------|
| «Ключ не принят» (401/403) | проверь ключ и провайдера в ⚙ |
| «Лимит запросов» (429) | подожди или смени модель |
| «Нет средств» (402) | пополни баланс или смени провайдера |
| «Модель или Base URL не найдены» (404) | Base URL должен заканчиваться на `/v1` |
| «Нет связи с API» | интернет, firewall или локальный сервер не запущен |
| Спрайт не виден | нужен `neutral.webp` в папке персонажа |

## Об этом репозитории

Здесь только сайт и готовые сборки. Исходный код приложения не публикуется.

Фан-проект. Doki Doki Literature Club и спрайты принадлежат Team Salvato, использование только личное некоммерческое.

---

## English

**AI companion for your desktop** in Doki Doki Literature Club style: an always-on-top transparent window, four characters, emotions, memory, screen vision and desktop control.

![Monika Assistant](img/solo.png)

### Download

- [Monika-Portable.zip](https://github.com/callvito/desktop-monika/releases/latest/download/Monika-Portable.zip) — Windows 10/11, about 133 MB.
- Unpack and run `start.vbs` (silent) or `Monika.exe`.
- Bring your own OpenAI-compatible API key: OpenCode Go, DeepSeek, Ollama or LM Studio.

Site: [callvito.github.io/desktop-monika](https://callvito.github.io/desktop-monika/)

Old versions: [callvito.github.io/desktop-monika/#versions](https://callvito.github.io/desktop-monika/#versions)

### Features

| Feature | Try |
|---------|-----|
| Chat with memory | “hello”, “what did we discuss?” |
| Four characters | ⚙ → Character, or “invite Yuri” |
| Emotions and sprites | the model emits a tag, the sprite changes |
| Screen vision | “look at this skin” |
| Clicks and typing | “click this video”, “type into search…” |
| Launch apps | “open notepad”, “launch Fortnite” |
| Media and volume | “pause the music”, “quieter” |
| Windows | “minimize everything”, “switch to Chrome” |
| Files | “find my essay”, drag a file onto the window |
| Reminders | “remind me in 20 minutes to check the tea” |
| Clipboard | `Ctrl+Alt+C` — explain or translate |
| Club room | “Room” button: fullscreen background, Esc to exit |
| User gender | male / female / unspecified in settings |
| Poems | “Poem” menu, scored after generation |
| Widgets | clock, weather, mood, now playing |

### Controls

| Action | Keys |
|--------|------|
| Ask | bottom input, Enter |
| Show / hide | `Ctrl+Alt+M` (fallback `Ctrl+Alt+Shift+M`), configurable in ⚙ |
| Explain clipboard | `Ctrl+Alt+C` |
| Stop clicks and typing | `Ctrl+Alt+X` |
| Quit | `Ctrl+Alt+Q` or ✕ |
| Pet | move the mouse over her head |

The window is always on top, stays out of the taskbar and starts in the tray.

### Providers

| Provider | Base URL | Default model |
|----------|----------|---------------|
| OpenCode Go | `https://opencode.ai/inference/go/v1` | `glm-5.3-flash` |
| OpenCode (balance) | `https://opencode.ai/inference/openai/v1` | `deepseek-v4.1-flash` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| Ollama | `http://localhost:11434/v1` | `llama3.1` |
| LM Studio | `http://localhost:1234/v1` | any loaded model |

The key stays local: `%APPDATA%\monika-desktop-assistant\config.json`.

### Updates

- The app checks releases once a day and offers the new version.
- Manual check: ⚙ → “Check for updates”.
- Data survives updates.

### Troubleshooting

| Error | Fix |
|-------|-----|
| “Key rejected” (401/403) | check the key and provider in ⚙ |
| “Rate limited” (429) | wait or switch model |
| “No funds” (402) | top up or switch provider |
| “Model or Base URL not found” (404) | Base URL must end with `/v1` |
| “No connection to API” | internet, firewall or local server down |
| Sprite missing | need `neutral.webp` in the character folder |

### About this repository

This repository contains only the landing page and ready builds. Application source code is not published.

Fan project. Doki Doki Literature Club and its sprites belong to Team Salvato, personal non-commercial use only.
