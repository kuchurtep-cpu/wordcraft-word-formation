# WordCraft — Word Formation Lab

Интерактивный SPA-тренажёр английского словообразования: `-ment`, `-ic / -al`, `-ly / -ally`, `en- / -en`.
Чистые HTML, CSS и JavaScript — без сборки, зависимостей и бэкенда. Прогресс хранится в `localStorage`.

**Демо:** https://kuchurtep-cpu.github.io/wordcraft-word-formation/

![Vanilla JS](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=000)
![No build](https://img.shields.io/badge/build-none-0D9488)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-4F46E5?logo=github)

---

## Что внутри

| Раздел | Что делает |
| --- | --- |
| **📚 Теория** | Три раскрывающихся правила с примерами и подсказками + 43 флеш-карточки с 3D-переворотом, фильтрами, переводом и отметкой «освоено». |
| **🧩 Конструктор** | Мини-игра на 60 секунд: основа + часть речи → выберите правильную форму. Комбо-множитель до ×5, подсветка аффиксов. |
| **🔎 Детектив** | 23 экзаменационных предложения и 58 пропусков. Умная проверка различает «неверное слово» и «верное словообразование, но неверную грамматическую форму». |
| **🏆 Квиз** | 15 вопросов с ловушками, объяснение после каждого ответа, итоговый экран и рекорд. |

Дополнительно:

- XP за ответы, ежедневная серия (streak), 6 наград, общий прогресс в шапке.
- Конфетти на успехах, shake-анимация на ошибках, тосты о наградах.
- Тёмных зависимостей нет: только Google Fonts (Plus Jakarta Sans).
- Адаптивная вёрстка и `prefers-reduced-motion`.
- Весь прогресс — в браузере, без регистрации и сервера.

## Структура

```
wordcraft/
├── index.html   # разметка и контент теории
├── style.css    # дизайн-система, адаптив, анимации
├── app.js       # данные, состояние, 4 игровых модуля
├── .nojekyll    # отключает Jekyll на GitHub Pages
├── LICENSE
└── README.md
```

## Локальный запуск

Достаточно открыть `index.html` в браузере. Для корректной работы с `localStorage` удобнее поднять локальный сервер:

```bash
python -m http.server 8000
# затем откройте http://localhost:8000
```

Или:

```bash
npx serve .
```

## Деплой на GitHub Pages — 3 шага

1. **Создайте репозиторий** на GitHub (например, `wordcraft-word-formation`). Публичный — обязательно, иначе Pages не включится.
2. **Загрузите файлы** из этой папки в корень репозитория (ветка `main`):
   ```bash
   git init
   git add .
   git commit -m "WordCraft: word formation trainer"
   git branch -M main
   git remote add origin https://github.com/USERNAME/wordcraft-word-formation.git
   git push -u origin main
   ```
3. **Включите Pages:** откройте `Settings → Pages`, в разделе *Build and deployment* выберите **Deploy from a branch**, ветку **main** и папку **/(root)**, нажмите **Save**.

Через минуту приложение будет доступно по адресу:

```
https://USERNAME.github.io/wordcraft-word-formation/
```

> Если репозиторий называется `USERNAME.github.io`, адрес будет просто `https://USERNAME.github.io/`.

### Вариант через GitHub CLI

```bash
gh repo create wordcraft-word-formation --public --source=. --push
gh api --method POST repos/USERNAME/wordcraft-word-formation/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

Проверить статус сборки: `gh api repos/USERNAME/wordcraft-word-formation/pages/builds/latest`.

## Как работает умная проверка

Для каждого пропуска хранится набор допустимых ответов и «семейство» однокоренных форм.
Если введённое слово входит в семейство, но не совпадает с ожидаемой формой, ответ подсвечивается янтарным и показывается подсказка:

> «Слово образовано верно, но форма не та. Проверьте грамматику: после `several` — множественное число».

Точный ответ даёт **+20 XP**, подсказка объясняет часть речи и нужное время/число.

## Данные

- 15 существительных с `-ment`
- 10 пар прилагательное → наречие
- 18 глаголов с `en- / -en`
- 23 предложения / 58 пропусков
- 15 вопросов финального квиза

Словарь и предложения взяты из учебных материалов к заданию Word Formation.

## Лицензия

[MIT](LICENSE) © 2026
