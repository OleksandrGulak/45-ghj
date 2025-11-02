# React + Redux Toolkit App

## 🧩 Опис проекту

Цей проєкт є прикладом **інтеграції Redux Toolkit у існуючий React-додаток**, створений за допомогою **Vite**.  
Первинно додаток використовував локальний стан (через контекст або пропси), але тепер логіка стану перенесена до **Redux** для централізованого управління.

Використано сучасний підхід з:
- `@reduxjs/toolkit` (createSlice, configureStore)
- `react-redux` (Provider, useSelector, useDispatch)
- Слайсами (`slices/`) для розділення логіки стану

Проєкт демонструє базовий CRUD-функціонал зі списком користувачів:
- Перегляд списку користувачів  
- Вибір користувача  
- Редагування імені користувача  
- Видалення користувача  

---

## 🚀 Стек технологій

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Redux](https://react-redux.js.org/)
- CSS (просте стилювання)

---

## 📂 Структура проекту

```
my-redux-app/
├── src/
│ ├── redux/
│ │ ├── store.js
│ │ └── slices/
│ │ └── usersSlice.js
│ ├── components/
│ │ ├── UserList.jsx
│ │ └── UserProfile.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── package.json
├── vite.config.js
└── README.md
```

### Клонування репозиторію

git clone https://github.com/OleksandrGulak/45.git

Встановлення залежностей

npm install

Запуск у режимі розробки

npm run dev
Після цього відкрий http://localhost:5173 у браузері.

## 🧠 Основні концепти Redux у проєкті
Store
src/redux/store.js — створює глобальний Redux Store і підключається до додатку через <Provider>.

Slice
src/redux/slices/usersSlice.js — містить логіку роботи з користувачами:

addUser, removeUser, updateUser, selectUser, setUsers

Початковий стан: список користувачів і поточний вибраний користувач

Компоненти
UserList — відображає список користувачів, дозволяє вибрати або видалити користувача.

UserProfile — відображає деталі вибраного користувача, дозволяє редагувати ім’я.