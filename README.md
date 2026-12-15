# Прокат велосипедов (Bike-Rental)

Учебный проект по дисциплине «Базы данных»: REST API информационной системы проката велосипедов на **Node.js** (Express) и **PostgreSQL** с использованием ORM **Sequelize**.

Система ведёт учёт пунктов проката, велосипедов, клиентов, сотрудников, тарифов, договоров, оплат и технического обслуживания. Она заменяет ведение записей вручную: по базе видно, какие велосипеды свободны, кто и по какому тарифу их взял, сколько оплачено и что было в ремонте.

База данных состоит из 11 таблиц, связанных 14 внешними ключами:

![Схема базы данных Bike-Rental](db-schema.png)

## Установка

Нужны [Git](https://git-scm.com) и [Docker](https://www.docker.com) с Docker Compose. Node.js и PostgreSQL отдельно ставить не нужно: они запускаются в контейнерах.

```bash
git clone https://github.com/tr1pleX-1/bike-rental.git
cd bike-rental
cp .env.sample .env
docker compose up -d --build
```

Таблицы создаются автоматически при первом запуске, база при этом пустая.

| Сервис | Адрес |
|---|---|
| API | http://localhost:6868 |
| Документация Swagger | http://localhost:6868/api-docs |
| PostgreSQL | `localhost:5436`, база `bike_rental_db` |

Порты, логин и пароль БД задаются в файле `.env`.

Остановить проект: `docker compose down`. Остановить и удалить данные БД: `docker compose down -v`.

## Использование

Добавить категорию велосипедов:

```bash
curl -X POST http://localhost:6868/api/bikecategories \
  -H "Content-Type: application/json" \
  -d '{"name": "Горный", "description": "Велосипеды для бездорожья"}'
```

Получить все категории, найти категорию по названию, получить категорию по `id`:

```bash
curl http://localhost:6868/api/bikecategories
curl -G http://localhost:6868/api/bikecategories --data-urlencode "name=Горный"
curl http://localhost:6868/api/bikecategories/1
```

Для каждой сущности доступны методы `POST`, `GET`, `PUT` и `DELETE`:

| Сущность | Путь |
|---|---|
| Пункты проката | `/api/rentalpoints` |
| Категории велосипедов | `/api/bikecategories` |
| Велосипеды | `/api/bikes` |
| Клиенты | `/api/clients` |
| Сотрудники | `/api/employees` |
| Тарифы | `/api/tariffs` |
| Цены тарифов | `/api/tariffprices` |
| Договоры | `/api/contracts` |
| Состав договоров | `/api/contractitems` |
| Оплаты | `/api/payments` |
| Техническое обслуживание | `/api/maintenances` |

Дополнительные запросы:

| Запрос | Результат |
|---|---|
| `GET /api/bikes/{id}/categoryname` | название категории велосипеда |
| `GET /api/bikes/{id}/category` | категория велосипеда |
| `GET /api/bikes/{id}/maintenances` | обслуживание велосипеда |
| `GET /api/rentalpoints/{id}/bikes?status=` | велосипеды пункта с заданным статусом |
| `GET /api/clients/{id}/contracts` | договоры клиента |
| `GET /api/clients/{id}/bikes` | велосипеды, которые брал клиент |
| `GET /api/contracts/{id}/bikes` | велосипеды в договоре |
| `GET /api/employees/{id}/payments?from=&to=` | оплаты, принятые сотрудником за период |

## Вклад

1. Сделайте форк репозитория и создайте ветку: `git checkout -b my-feature`.
2. Внесите изменения и проверьте запуск: `docker compose up -d --build`.
3. Если меняется API, обновите описание `@swagger` в `bike-rental-app/app/routes`.
4. Отправьте ветку и откройте pull request.

## Документация

- Описание всех методов API в Swagger UI: http://localhost:6868/api-docs (после запуска проекта)
- [Модели данных](bike-rental-app/app/models) и [связи между ними](bike-rental-app/app/models/references.model.js)
- [Маршруты API](bike-rental-app/app/routes)

## Лицензия

ISC, указана в [package.json](bike-rental-app/package.json).

## Контакты

Автор: Ганиев Эмин, группа И-2-25, КИПУ имени Февзи Якубова.

Вопросы и сообщения об ошибках: [Issues](https://github.com/tr1pleX-1/bike-rental/issues).

## Благодарности

В проекте используются [Express](https://expressjs.com), [Sequelize](https://sequelize.org), [PostgreSQL](https://www.postgresql.org), [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) и [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express).
