# VOID

[Русская версия](#ru) · [Vanilla JS](native/) · [TypeScript](with-infrastructure/) · [React](framework/)

One sign-in screen implemented three ways. This frontend coursework project shows how form validation, UI state and testing change as the same interaction moves from browser APIs to React. All versions use the same [design specification](DESIGN.md) and stylesheet.

![VOID sign-in with demo instructions and the email and password form](preview.png)

| Version | What to explore |
| --- | --- |
| [Vanilla JavaScript](native/README.md) | DOM events, input validation and saved email in `localStorage` |
| [TypeScript](with-infrastructure/README.md) | Strict typing, Vite, ESLint, Prettier and unit tests with Vitest |
| [React](framework/README.md) | React 19 components, Zustand state and interaction tests with React Testing Library |

## Try the sign-in flow

Open `native/index.html` in a browser for the quickest demo. Select **Подставить демоданные** to fill the public test credentials below. Authentication runs entirely in the browser; the Google and GitHub examples explain that OAuth is not connected.

| Email | Password |
| --- | --- |
| `demo@void.system` | `VoidAccess2026!` |

1. Enter an invalid email to see validation feedback.
2. Use the demo email with an incorrect password, then retry with the password above.
3. Enable the option to remember the email and reload the page to check persistence.

## Run the React version

From the repository root, use fnm to select the project’s Node.js version.

```bash
fnm install
fnm use
cd framework
npm ci
npm run dev
```

For the TypeScript version, replace `cd framework` with `cd with-infrastructure`. Run the following checks from either package directory after installing dependencies.

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The TypeScript version also supports `npm run format:check`.

---

<a id="ru"></a>

## VOID

Интерактивный интерфейс авторизации.

Учебный проект по курсу «Разработка на JavaScript».

Проект содержит три независимые реализации одного интерфейса с постепенным усложнением используемых технологий.

## Этапы разработки

| Директория | Технологии | Статус |
|---|---|---|
| `native/` | HTML, CSS, JavaScript | Реализовано |
| `with-infrastructure/` | TypeScript, Vite, ESLint, Prettier, Vitest | Реализовано |
| `framework/` | React, TypeScript, Zustand, Vitest, React Testing Library | Реализовано |

## Native

Первая реализация интерфейса без сторонних библиотек.

- HTML, CSS и JavaScript.
- Адаптивный интерфейс.
- Валидация формы.
- Демонстрационная авторизация.
- Сохранение email в `localStorage`.

**Запуск:** откройте `native/index.html` в браузере.

Подробнее: [native/README.md](native/README.md).

## Infrastructure

Вторая реализация с инструментарием современной JavaScript-разработки.

### Технологии

- Node.js и npm.
- TypeScript со строгой конфигурацией.
- Vite — сервер разработки и сборщик.
- ESLint — статический анализ кода.
- Prettier — форматирование.
- Vitest — модульное тестирование.

### Запуск

```bash
fnm install
fnm use
cd with-infrastructure
npm ci
npm run dev
```

### Проверки

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

Подробнее: [with-infrastructure/README.md](with-infrastructure/README.md).

## Framework

Третья реализация интерфейса на React.

### Технологии

- React 19.
- TypeScript 6 со строгой конфигурацией.
- Vite 8.
- Zustand 5 для управления состоянием.
- ESLint.
- Vitest и React Testing Library для тестирования логики и компонентов.
- jsdom для браузерного окружения тестов.

### Запуск

```bash
fnm install
fnm use
cd framework
npm ci
npm run dev
```

### Проверки

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Подробнее: [framework/README.md](framework/README.md).

## Тестовые данные

Для демонстрационной авторизации используются:

| Поле | Значение |
|---|---|
| Email | `demo@void.system` |
| Password | `VoidAccess2026!` |

## Возможности интерфейса

- Ввод email и пароля.
- Проверка корректности введённых данных.
- Переключение видимости пароля.
- Запоминание email.
- Демонстрация успешной и неуспешной авторизации.
- Демонстрационные кнопки входа через Google и GitHub.

## Ограничения

Проект демонстрирует клиентскую часть интерфейса авторизации. Реального сервера, базы данных, OAuth и полноценной системы аутентификации нет. Учетные данные предназначены только для демонстрации.
