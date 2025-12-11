# 🚀 Налаштування Netlify для Telegram групи

## 📋 Ваші дані:

- **Chat ID групи:** `-4998534635`
- **Bot Token:** `8480591574:AAE-2viB2dvMSOn30UA6M8I2d5mJuMESArQ`

---

## ✅ Крок 1: Додати Environment Variables на Netlify

1. Перейдіть на **Netlify**: https://app.netlify.com
2. Відкрийте ваш сайт `tbc140`
3. Перейдіть в **Site settings** → **Environment variables**
4. Натисніть кнопку **Add a variable** (Додати змінну)

### Додайте першу змінну:

- **Key:** `TELEGRAM_BOT_TOKEN`
- **Value:** `8480591574:AAE-2viB2dvMSOn30UA6M8I2d5mJuMESArQ`
- Натисніть **Save**

### Додайте другу змінну:

- **Key:** `TELEGRAM_CHAT_ID`
- **Value:** `-4998534635` (з мінусом!)
- Натисніть **Save**

---

## ✅ Крок 2: Завантажити оновлений код на GitHub

Код функції вже оновлено! Тепер потрібно завантажити файл на GitHub:

### Варіант А: Через GitHub веб-інтерфейс (найпростіше)

1. Відкрийте ваш репозиторій на GitHub
2. Перейдіть в папку `netlify/functions/`
3. Натисніть на файл `telegram.js`
4. Натисніть кнопку **✏️ Edit** (зверху праворуч)
5. Скопіюйте весь код з файлу `netlify/functions/telegram.js` з вашого проекту
6. Вставте в редактор GitHub
7. Прокрутіть вниз, напишіть коментар: "Оновлено код для роботи з Telegram групою"
8. Натисніть **Commit changes**

### Варіант Б: Через GitHub Desktop

1. Відкрийте GitHub Desktop
2. Переконайтеся, що файл `netlify/functions/telegram.js` змінено
3. Впишіть коментар: "Оновлено код для роботи з Telegram групою"
4. Натисніть **Commit to main**
5. Натисніть **Push origin**

---

## ✅ Крок 3: Перезапустити деплой на Netlify

⚠️ **ВАЖЛИВО!** Після додавання Environment Variables та оновлення коду потрібно перезапустити деплой.

1. На Netlify перейдіть в **Deploys**
2. Натисніть **Trigger deploy** (кнопка справа вгорі)
3. Виберіть **Clear cache and deploy site**
4. Зачекайте 1-2 хвилини поки деплой завершиться

---

## ✅ Крок 4: Перевірити права бота в Telegram групі

1. Відкрийте вашу Telegram групу
2. Перейдіть в налаштування групи
3. Переконайтеся, що ваш бот:
   - ✅ Доданий до групи
   - ✅ Має права "Send messages" (або є адміністратором)

**Якщо бот не в групі:**
1. Відкрийте групу
2. Налаштування групи → Add members
3. Знайдіть вашого бота (через ім'я або username)
4. Додайте його

---

## ✅ Крок 5: Перевірка

1. Відкрийте ваш сайт
2. Заповніть форму замовлення:
   - Введіть ім'я: `Тест`
   - Введіть телефон: `+380123456789`
3. Натисніть кнопку відправки
4. Перевірте Telegram групу - має прийти повідомлення! ✅

---

## 🔍 Якщо не працює:

### Перевірте логи Netlify:

1. На Netlify перейдіть в **Site settings** → **Functions**
2. Натисніть на функцію **telegram**
3. Перейдіть в **Logs**
4. Подивіться на останні виклики

### Можливі помилки:

**"Bad Request: chat not found"**
- Бот не доданий до групи
- Chat ID неправильний

**"Forbidden: bot is not a member of the group"**
- Бот не в групі - додайте його

**"Forbidden: bot was blocked by the user"**
- Бот заблокований - розблокуйте

---

## 📋 Чек-лист:

- [ ] TELEGRAM_BOT_TOKEN додано на Netlify
- [ ] TELEGRAM_CHAT_ID додано на Netlify (значення: `-4998534635`)
- [ ] Оновлений код `telegram.js` завантажено на GitHub
- [ ] Деплой перезапущено на Netlify
- [ ] Бот доданий до Telegram групи
- [ ] Бот має права надсилати повідомлення
- [ ] Форма протестована - повідомлення прийшло в групу

---

## 💡 Швидкий старт:

1. **Netlify** → Site settings → Environment variables → Додати:
   - `TELEGRAM_BOT_TOKEN` = `8480591574:AAE-2viB2dvMSOn30UA6M8I2d5mJuMESArQ`
   - `TELEGRAM_CHAT_ID` = `-4998534635`

2. Завантажити оновлений `netlify/functions/telegram.js` на GitHub

3. **Netlify** → Deploys → Trigger deploy → Clear cache and deploy

4. Перевірити!

---

**Готово!** Заявки тепер будуть приходити в вашу Telegram групу! 🎉



