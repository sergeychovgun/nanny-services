# Nanny Services

Застосунок компанії, що пропонує послуги нянь: React 19 + Vite, Firebase Authentication та Realtime Database.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111111)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_+_RTDB-FFCA28?logo=firebase&logoColor=111111)](https://firebase.google.com)

## Зміст

1. [Посилання](#посилання)
2. [Стек](#стек)
3. [Сторінки](#сторінки)
4. [Можливості](#можливості)
5. [База даних](#база-даних)
6. [Каталог src](#каталог-src)
7. [Запуск](#запуск)
8. [Env](#env)
9. [Деплой](#деплой)
10. [ТЗ](#тз)

## Посилання

| Що | Де |
| --- | --- |
| Сайт | _додати після деплою_ |
| Макет | [Figma](https://www.figma.com/design/Au3AxOtRXHoN6OPft3g1AF/Nanny-Sevices--Copy-?node-id=0-1) |

## Стек

| Технологія | Роль |
| --- | --- |
| React 19 + Vite | UI і збірка |
| React Router | маршрутизація, приватна сторінка Favorites |
| Firebase Auth | реєстрація, логін, поточний користувач, логаут |
| Realtime Database | колекція `babysitters`, обрані в `users/{uid}/favorites` |
| react-hook-form + yup | форми та валідація |
| react-hot-toast | сповіщення |
| CSS Modules | стилі за макетом, гумова верстка 320–1440px, червона палітра `#F03F3B` |
| ESLint 9 / Prettier | якість коду |

## Сторінки

| Шлях | Доступ | Що робить |
| --- | --- | --- |
| `/` | всі | заголовок, слоган, посилання «Get started» на `/nannies` |
| `/nannies` | всі | список нянь, фільтри, «Load more» |
| `/favorites` | лише авторизовані | обрані няні, ті самі картки та фільтри |

## Можливості

- Модалки (реєстрація, логін, запис на зустріч) закриваються хрестиком, кліком по backdrop та клавішею Esc.
- На `/nannies` одразу 3 картки, «Load more» робить новий запит до БД (курсорна пагінація `startAfter` / `endBefore`).
- Фільтри (кастомний дропдаун як у макеті): A to Z, Z to A, Less than / Greater than `PRICE_LIMIT` (10$, `src/constants/filters.js`), Popular / Not popular, Show all.
- Серце: неавторизованому — повідомлення, авторизованому — додає або прибирає з обраних; стан зберігається в БД і переживає оновлення сторінки.
- «Read more» розкриває відгуки та кнопку «Make an appointment».

## Дизайн

Палітра — червона з UI Kit макета (`#F03F3B`), токени в `src/styles/variables.css`. Синя (`#0957C3`) і зелена (`#103931`) теми з того ж UI Kit вмикаються атрибутом `data-theme="blue"` / `data-theme="green"` на `<html>`.

Фото для правої частини головної лежить у `public/hero.jpg`. Зараз там заглушка; заміни її фото з макета (Figma → виділити прямокутник з фото → Export → JPG).

## База даних

```text
babysitters/{id}
  name, avatar_url, birthday, experience, reviews[], education,
  kids_age, price_per_hour, location, about, characters[], rating

users/{uid}
  profile     name, email
  favorites   { [nannyId]: true }
```

Індекси (`name`, `price_per_hour`, `rating`) і правила доступу — у `database.rules.json`; їх потрібно вставити в Firebase Console → Realtime Database → Rules.

Наповнення колекції:

1. Покласти `babysitters.json` у `src/db/babysitters.json`.
2. `npm run seed:prepare` — створює `src/db/babysitters.keyed.json` з ключами `nanny-001`, `nanny-002`, …
3. У Console відкрити вузол `babysitters` → меню `⋮` → **Import JSON** → вибрати згенерований файл.

## Каталог src

```text
src/
├── main.jsx, App.jsx
├── components/    Header, Modal, Field, AuthForm, AppointmentForm,
│                  Filter, NannyCard, NanniesList, Loader, Icons
├── pages/         Home, Nannies, Favorites
├── routes/        PrivateRoute
├── context/       AuthContext, FavoritesContext
├── firebase/      config, auth, nannies, favorites
├── schemas/       yup-схеми форм
├── constants/     фільтри, розмір сторінки
├── utils/         age, applyFilter
└── styles/        variables.css, global.css
```

## Запуск

Потрібен Node.js 20+.

```bash
npm install
cp .env.template .env
npm run dev
```

| Команда | Результат |
| --- | --- |
| `npm run dev` | dev-сервер Vite |
| `npm run build` | збірка в `dist` |
| `npm run preview` | перегляд збірки |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm run seed:prepare` | підготовка JSON для імпорту |

## Env

Значення беруться з Firebase Console → Project settings → Your apps (Web). Увімкнути Authentication → Email/Password.

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_DATABASE_URL`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`

## Деплой

- **Netlify:** build command `npm run build`, publish directory `dist`; `public/_redirects` уже налаштований для SPA. Додати змінні `VITE_FIREBASE_*` в Site settings.
- **GitHub Pages:** збирати з `VITE_BASE_PATH=/назва-репозиторію/`; для SPA-роутів потрібен `404.html`-fallback, тому Netlify простіший.
- У Firebase Authentication → Settings → Authorized domains додати домен хостингу.

## ТЗ

Три сторінки (Home, Nannies, приватна Favorites), авторизація через Firebase, форми на react-hook-form + yup, колекція нянь у Realtime Database, пагінація «Load more», обрані, «Read more», форма запису на зустріч, завдання із зірочкою — React Router. Верстка гумова від 320px до 1440px, без помилок у консолі, код без коментарів.
