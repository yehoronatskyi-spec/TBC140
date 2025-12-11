# Інструкція з налаштування Cloudflare Pages

## Крок 1: Підготовка проекту

1. Переконайтеся, що всі файли знаходяться в кореневій папці проекту
2. Структура має бути такою:
   ```
   ├── index.html
   ├── thank-you.html
   ├── warranty.html
   ├── privacy.html
   ├── functions/
   │   └── api/
   │       └── telegram.js
   └── [всі зображення та інші файли]
   ```

## Крок 2: Деплой на Cloudflare Pages

### Варіант 1: Через GitHub (рекомендовано)

1. Завантажте проект на GitHub репозиторій
2. Зайдіть на [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Перейдіть до **Pages** > **Create a project**
4. Оберіть **Connect to Git**
5. Підключіть ваш GitHub репозиторій
6. Налаштування build:
   - **Framework preset**: None
   - **Build command**: (залиште порожнім)
   - **Build output directory**: `/` (корінь проекту)
7. Натисніть **Save and Deploy**

### Варіант 2: Через Wrangler CLI

1. Встановіть Wrangler CLI:
   ```bash
   npm install -g wrangler
   ```

2. Авторизуйтеся:
   ```bash
   wrangler login
   ```

3. Задеплойте проект:
   ```bash
   wrangler pages deploy .
   ```

## Крок 3: Налаштування змінних середовища

1. У Cloudflare Dashboard перейдіть до вашого Pages проекту
2. Перейдіть до **Settings** > **Environment Variables**
3. Додайте змінні середовища:

   **Для Production:**
   - `TELEGRAM_BOT_TOKEN` = ваш токен Telegram бота (наприклад: `8480591574:AAGGBRxpnDmuYYse6JiGs99kaUywOv47sLs`)
   - `TELEGRAM_CHAT_ID` = ID вашого чату/групи (наприклад: `-1003403684251`)

   **Для Preview (опціонально):**
   - Можете додати ті самі змінні для тестування

4. Натисніть **Save**

## Крок 4: Перевірка роботи

1. Після деплою перейдіть на ваш сайт
2. Заповніть форму заявки
3. Перевірте, чи прийшло повідомлення в Telegram

## Як отримати TELEGRAM_CHAT_ID

1. Створіть бота через [@BotFather](https://t.me/BotFather)
2. Додайте бота до групи або чату
3. Відправте повідомлення в групу/чат
4. Відкрийте в браузері: `https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates`
5. Знайдіть `chat.id` у відповіді (для груп це буде негативне число, наприклад: `-1003403684251`)

## Усунення проблем

### Помилка 404 при відправці форми
- Переконайтеся, що файл `functions/api/telegram.js` існує
- Перевірте, що endpoint у `index.html` вказує на `/api/telegram`

### Помилка "Server configuration error"
- Перевірте, що змінні середовища `TELEGRAM_BOT_TOKEN` та `TELEGRAM_CHAT_ID` налаштовані в Cloudflare Dashboard
- Переконайтеся, що змінні додані для правильного environment (Production/Preview)

### Помилка від Telegram API
- Перевірте правильність токену бота
- Перевірте правильність `TELEGRAM_CHAT_ID` (для груп має бути негативне число)
- Переконайтеся, що бот доданий до групи/чату

## Додаткова інформація

- Документація Cloudflare Pages: https://developers.cloudflare.com/pages/
- Документація Cloudflare Functions: https://developers.cloudflare.com/pages/platform/functions/

