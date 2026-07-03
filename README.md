# Evelent Mailer (EMailer)

Библиотека для отправки email из Node.js.

## Установка

```bash
npm install emailer
```

Или из репозитория:

```bash
git clone https://github.com/evelent-core/EvelentMailer.git
cd EvelentMailer
npm install
```

## Быстрый старт

```js
const emailer = require('emailer');

const transporter = emailer.createTransport({
    host: 'smtp.example.com',
    port: 587,
    secure: false,
    auth: {
        user: 'user@example.com',
        pass: 'password'
    }
});

await transporter.sendMail({
    from: '"Sender" <user@example.com>',
    to: 'recipient@example.com',
    subject: 'Hello',
    text: 'Текст письма',
    html: '<b>HTML версия</b>'
});
```

## SMTP через URL

```js
const transporter = emailer.createTransport('smtp://user:pass@smtp.example.com:587');
```

## Тестовый аккаунт (Ethereal)

```js
const testAccount = await emailer.createTestAccount();
const transporter = emailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
        user: testAccount.user,
        pass: testAccount.pass
    }
});

const info = await transporter.sendMail({ /* ... */ });
console.log(emailer.getTestMessageUrl(info));
```

## Транспорты

| Тип | Описание |
|-----|----------|
| SMTP | Стандартная отправка через SMTP-сервер |
| SMTP Pool | Пул соединений для массовой рассылки |
| Sendmail | Отправка через локальный sendmail |
| Stream | Вывод MIME в поток (без отправки) |
| JSON | Сериализация письма в JSON |
| SES | Amazon SES через `@aws-sdk/client-sesv2` |

## TypeScript

Типы встроены в пакет — отдельный `@types/emailer` не нужен.

```ts
import emailer, { Transporter, MailOptions } from 'emailer';

const transporter: Transporter = emailer.createTransport({
    host: 'smtp.example.com',
    port: 587,
    auth: { user: 'user@example.com', pass: 'password' }
});

const mail: MailOptions = {
    to: 'recipient@example.com',
    subject: 'Hello',
    text: 'Привет'
};

await transporter.sendMail(mail);
```

## API

### `emailer.createTransport(options)`

Создаёт транспорт для отправки писем. Принимает объект конфигурации, URL (`smtp://...`) или плагин-транспорт.

### `emailer.createTestAccount([apiUrl], [callback])`

Создаёт временный тестовый SMTP-аккаунт на [ethereal.email](https://ethereal.email).

### `emailer.getTestMessageUrl(info)`

Возвращает URL для просмотра тестового письма в браузере.

## Разработка

```bash
npm run lint      # проверка ESLint
npm run format    # форматирование Prettier
```

## Требования

Node.js >= 6.0.0
