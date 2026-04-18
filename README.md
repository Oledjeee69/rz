# Elfsight Test Task (Rick and Morty API)

## Локальный запуск

1. Установите зависимости: `npm install`
2. Запустите dev-сервер: `npm start`
3. Откройте в браузере адрес, который покажет CLI (обычно [http://localhost:3000](http://localhost:3000)).

## Сборка

- Продакшен-сборка: `npm run build`
- Проверка ESLint (с автоисправлением и Prettier): `npm run lint`

## Деплой на GitHub Pages

1. Убедитесь, что в `package.json` задано:
   - `homepage`: `https://oledjeee69.github.io/rz`
2. Первый деплой:
   - `npm run deploy`
3. В GitHub откройте Settings → Pages и убедитесь, что Source = `gh-pages` branch.
