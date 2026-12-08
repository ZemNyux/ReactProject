# 🏥 ReactProject — City Morgue shop: React + Dexie + JWT

<div align="center">

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind 4](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Redux](https://img.shields.io/badge/Redux%20Toolkit-2-764ABC?style=flat-square&logo=redux&logoColor=white)
![Dexie](https://img.shields.io/badge/Dexie-IndexedDB-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Jest](https://img.shields.io/badge/tests-Jest%2030-C21325?style=flat-square&logo=jest&logoColor=white)

</div>

Новейшая итерация магазина **City Morgue**: слои `api` / `db` / `models` / `state`, оффлайн-кэш в **IndexedDB** через Dexie, мок-сервер через переменные окружения и имитация авторизации **JWT**. Архитектурно самый «взрослый» фронтенд-проект в профиле.

## ✨ Функционал

- **5 страниц**: `Home`, `Shop`, `CartPage`, `Checkout`, `Admin` + верхняя панель с навигацией и счётчиком корзины
- **Мок-API**: `src/api/mockServer.js` + `VITE_MOCK_API_BASE_URL` из `.env` — приложение работает без бэкенда (по умолчанию кушает inline JSON через data-URI)
- **Кэш в IndexedDB**: `src/db/cache.js` на **Dexie** — корзина/данные переживают перезагрузку страницы
- **Redux Toolkit** — слайс пользователя с именем и JWT-токеном (виден в шапке)
- **Корзина** через `useCart` из `state/contexts`
- **Tailwind CSS 4** (плагин `@tailwindcss/vite`) + `lucide-react` для иконок
- **react-hook-form** на формах, **i18next** на локализацию
- **Тесты**: Jest 30 + jsdom + React Testing Library + enzyme-адаптер под React 18

## 📂 Структура

```
src/
├── App.jsx          # топбар + роуты (react-router)
├── api/             # mockServer.js — фейковый бэкенд
├── config/          # конфигурация приложения
├── data/            # статические данные
├── db/              # cache.js — Dexie/IndexedDB
├── models/          # модели данных
├── pages/           # Home, Shop, CartPage, Checkout, Admin
├── state/           # redux-слайсы + contexts (корзина)
├── components/      # переиспользуемые компоненты
├── hooks/           # кастомные хуки
└── styles/          # main.css
```

## 🚀 Запуск

```bash
cp .env.example .env    # базовые переменные (мок-API, Spotify embed, hero-картинка)
npm install
npm run dev             # http://localhost:5173
npm run build           # прод-сборка
npm run test            # Jest
```

## 💡 Заметки из практики

- **Оффлайн--first**: данные мок-сервера кладутся в Dexie — UI рендерится из кэша мгновенно, как для медленной сети, так и для перезагрузки
- `.env.example` показывает типовой приём Vite-проектов: `VITE_*`-переменные доступны в коде через `import.meta.env`
- Внутри есть `config/` и Spotify-embed URL — страница Music встраивает треки спотифая

## 🔗 Эволюция City Morgue

| Репозиторий | Особенность |
|---|---|
| [CityMorgue](https://github.com/ZemNyux/CityMorgue) → [city-morgue-site](https://github.com/ZemNyux/city-morgue-site) | ранние итерации |
| [QWEN](https://github.com/ZemNyux/QWEN) | полное SPA: React 18 + Vite 5 + Query |
| **ReactProject** | **слои api/db/models/state + Dexie + JWT + Tailwind 4** |

---

<div align="center">
<i>IT STEP Academy · София · Backend направление</i>
</div>
