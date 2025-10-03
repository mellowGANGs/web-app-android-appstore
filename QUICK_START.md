# ⚡ Быстрый старт - 5 минут

Если вы опытный разработчик, вот краткая версия:

## 1️⃣ Установка (1 мин)

```bash
# В папке проекта
npm install
```

## 2️⃣ Запуск (1 мин)

```bash
npm start
```

## 3️⃣ Открыть на телефоне (3 мин)

1. Установите **Expo Go** на телефон
2. Отсканируйте QR-код
3. Готово! 🎉

---

## Структура проекта

```
src/screens/
├── HomeScreen.js          # Главная (цены, инфо)
├── AttractionsScreen.js   # 8 аттракционов
├── FoodMenuScreen.js      # Меню кафе (4 категории)
├── TicketsScreen.js       # Покупка билетов
└── ProfileScreen.js       # Профиль пользователя
```

## Основные настройки

**Цены** → `src/screens/TicketsScreen.js` (строки 11-12)
**Меню** → `src/screens/FoodMenuScreen.js` (строка 13+)
**Цвет бренда** → `#fec421` (используется везде)

## Команды

```bash
npm start          # Запуск dev сервера
npm run android    # Запуск на Android
npm run ios        # Запуск на iOS
npm run web        # Веб-версия (для теста)
```

## Технологии

- React Native 0.72.6
- Expo 49
- React Navigation 6
- Ionicons

---

**Полная инструкция:** См. `INSTALLATION_GUIDE.md`

