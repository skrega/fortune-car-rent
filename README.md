# Сервис: «Колесо Фортуны»

## 👨‍🔧 Легенда и задача сотрудника
**Сотрудник:** Администратор стойки проката.
**Задача:** Оформлять договоры аренды автомобилей. Сотрудник ищет клиента по базе (или регистрирует нового), проверяет доступность конкретного автомобиля на выбранные даты, оформляет аренду, добавляет дополнительные услуги (навигатор, детское кресло для кота) и принимает машину при возврате, фиксируя возможные штрафы.

## 📖 Сценарий работы (от начала до конца)
1. **Клиент приходит в офис.** Администратор ищет его по номеру водительского удостоверения. Если клиента нет — создаёт карточку (ФИО, телефон, номер ВУ).
2. **Выбор авто.** Клиент хочет взять конкретную машину на 3 дня. Администратор проверяет календарь бронирований этой машины и убеждается, что она свободна.
3. **Оформление аренды.** Создаётся **Договор аренды** (дата начала, дата окончания, итоговая стоимость, клиент, машина). 
4. **Доп. услуги.** Клиент просит добавить детское кресло для кота и зимнюю резину. Администратор добавляет **Позиции услуг** в договор.
5. **Возврат.** Клиент привозит машину. Администратор фиксирует **Акт возврата** (пробег, уровень топлива) и, если нужно, выписывает **Штраф** (например, за грязный салон или шерсть кота на сиденье).

## ⚖️ Правила данных
- **Одна аренда** может включать **несколько дополнительных услуг** (связь M:N).
- **Одна машина** может сдаваться в аренду много раз в разные даты, но **не может** быть в двух арендах одновременно (проверка на пересечение дат).
- **Клиент** не может взять машину, если у него есть неоплаченные штрафы (условное правило, реализуется проверкой перед выдачей).
- Стоимость аренды фиксируется в момент заключения договора (если парк поднимет цены, старые договоры не меняются).
- Машины имеют статус: `available` (свободна), `rented` (в аренде), `maintenance` (на ремонте).

## 📊 Вопрос для будущего отчёта
**Вопрос:** Какая машина принесла больше всего выручки за последний месяц и сколько раз её брали в аренду?
*(Или: Какие клиенты чаще всего берут дополнительные услуги?)*

---

## 🗄️ Проектирование базы данных

В базе **7 таблиц** (включая связующие). Ниже описана структура, которая совпадает с `schema.sql`.

Во втором задании к первоначальной схеме добавлено несколько полей и ограничений. Они нужны, чтобы сохранить цену на момент договора и не допустить пересечения аренд одной машины:

- `rental_services.unit_price` — цена услуги в этом договоре;
- `fines.paid_at` — когда штраф оплачен (`NULL`, если ещё не оплачен);
- у `rentals.total_price` проверка `>= 0`;
- у `returns.mileage` проверка `>= 0`;
- у `rental_services` уникальность пары `(rental_id, service_id)`;
- у `rentals` запрет пересечения периодов одной машины.

### 1. `clients` (Клиенты)
*Назначение: хранение информации о водителях.*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `full_name` | `VARCHAR(100)` | `NOT NULL` | Нет |
| `phone` | `VARCHAR(20)` | `NOT NULL`, **UNIQUE** (`clients_phone_key`) | Нет |
| `license_number` | `VARCHAR(20)` | `NOT NULL`, **UNIQUE** (`clients_license_number_key`) | Нет |
| `created_at` | `TIMESTAMP` | `NOT NULL`, `DEFAULT NOW()` | Нет |

### 2. `cars` (Автомобили)
*Назначение: автопарк.*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `brand` | `VARCHAR(50)` | `NOT NULL` | Нет |
| `model` | `VARCHAR(50)` | `NOT NULL` | Нет |
| `license_plate` | `VARCHAR(15)` | `NOT NULL`, **UNIQUE** (`cars_license_plate_key`) | Нет |
| `daily_price` | `NUMERIC(10,2)` | `NOT NULL`, `CHECK (daily_price > 0)` (`cars_daily_price_check`) | Нет |
| `status` | `VARCHAR(20)` | `NOT NULL`, `CHECK (status IN ('available', 'rented', 'maintenance'))` (`cars_status_check`) | Нет |

### 3. `rentals` (Договоры аренды)
*Назначение: фиксация факта выдачи машины.*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `client_id` | `INTEGER` | `NOT NULL`, **FOREIGN KEY** → `clients.id` (`rentals_client_id_fkey`) | Нет |
| `car_id` | `INTEGER` | `NOT NULL`, **FOREIGN KEY** → `cars.id` (`rentals_car_id_fkey`) | Нет |
| `start_date` | `TIMESTAMP` | `NOT NULL` | Нет |
| `end_date` | `TIMESTAMP` | `NOT NULL`, `CHECK (end_date > start_date)` (`rentals_end_after_start_check`) | Нет |
| `total_price` | `NUMERIC(10,2)` | `NOT NULL`, `DEFAULT 0`, `CHECK (total_price >= 0)` (`rentals_total_price_check`) | Нет |

Периоды аренды одной машины не пересекаются. Ограничение `rentals_no_overlapping_periods` использует диапазон `tsrange(start_date, end_date, '[)')`: конец периода в диапазон не входит. Поэтому новая аренда может начаться ровно в ту минуту, когда закончилась предыдущая. Для такого ограничения нужно расширение `btree_gist`.

### 4. `services` (Справочник доп. услуг)
*Назначение: каталог того, что можно допродать (навигатор, кресло для кота).*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `name` | `VARCHAR(100)` | `NOT NULL` | Нет |
| `price` | `NUMERIC(10,2)` | `NOT NULL`, `CHECK (price >= 0)` (`services_price_check`) | Нет |

`price` — текущая цена в каталоге. Она не подменяет цену уже оформленных договоров.

### 5. `rental_services` (Услуги в аренде) — **Связующая таблица (M:N)**
*Назначение: связывает договор аренды с конкретными услугами.*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `rental_id` | `INTEGER` | `NOT NULL`, **FOREIGN KEY** → `rentals.id` | Нет |
| `service_id` | `INTEGER` | `NOT NULL`, **FOREIGN KEY** → `services.id` | Нет |
| `quantity` | `INTEGER` | `NOT NULL`, `CHECK (quantity > 0)` (`rental_services_quantity_check`) | Нет |
| `unit_price` | `NUMERIC(10,2)` | `NOT NULL`, `CHECK (unit_price >= 0)` (`rental_services_unit_price_check`) | Нет |

Пара `(rental_id, service_id)` уникальна (`rental_services_rental_service_key`). Если нужно два детских кресла, это одна строка с `quantity = 2`, а не две одинаковые услуги. `unit_price` копируется из каталога в момент оформления.

### 6. `returns` (Возвраты)
*Назначение: фиксация состояния машины при возврате.*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `rental_id` | `INTEGER` | `NOT NULL`, **FOREIGN KEY** → `rentals.id`, **UNIQUE** (`returns_rental_id_key`, связь 1:1) | Нет |
| `return_date` | `TIMESTAMP` | `NOT NULL`, `DEFAULT NOW()` | Нет |
| `fuel_level` | `INTEGER` | `NOT NULL`, `CHECK (fuel_level BETWEEN 0 AND 100)` (`returns_fuel_level_check`) | Нет |
| `mileage` | `INTEGER` | `NOT NULL`, `CHECK (mileage >= 0)` (`returns_mileage_check`) | Нет |

Пока машину не вернули, акта возврата нет.

### 7. `fines` (Штрафы)
*Назначение: фиксация штрафов за повреждения или нарушения.*
| Поле | Тип PostgreSQL | Ключи / Ограничения | Nullable |
|------|----------------|---------------------|----------|
| `id` | `SERIAL` | **PRIMARY KEY** | Нет |
| `return_id` | `INTEGER` | `NOT NULL`, **FOREIGN KEY** → `returns.id` (`fines_return_id_fkey`) | Нет |
| `reason` | `VARCHAR(100)` | `NOT NULL` | Нет |
| `amount` | `NUMERIC(10,2)` | `NOT NULL`, `CHECK (amount > 0)` (`fines_amount_check`) | Нет |
| `paid_at` | `TIMESTAMP` | `DEFAULT NULL`. Если `NULL`, штраф не оплачен | Да |

Штраф не входит в `rentals.total_price`. Это отдельная сумма.

---

## 🔗 Связи между таблицами

1. **Связь 1:N (Клиент — Аренда)**
   * Один клиент (`clients.id`) может брать машины много раз (`rentals.client_id`).
2. **Связь 1:N (Машина — Аренда)**
   * Одна машина (`cars.id`) может сдаваться много раз (`rentals.car_id`).
3. **Связь M:N (Аренда — Услуги) через `rental_services`**
   * В одной аренде может быть много услуг, одна услуга может быть в разных арендах. Соединяются `rental_services.rental_id` и `rental_services.service_id`.
4. **Связь 1:1 (Аренда — Возврат)**
   * По одной аренде (`rentals.id`) оформляется не больше одного акта возврата (`returns.rental_id`).
5. **Связь 1:N (Возврат — Штрафы)**
   * При одном возврате (`returns.id`) может быть выписано несколько штрафов (`fines.return_id`).

---

## 🧩 Пример нормализации
Справочник `services` хранит название и текущую цену услуги. В каждом договоре цена отдельно записывается в `rental_services.unit_price`, а итог договора — в `rentals.total_price`.

Если поднять цену навигатора в каталоге, старые договоры не изменятся: в них останется цена, по которой услугу продали. Так убирается аномалия обновления и сохраняется история.

Проверка на учебной базе: после `UPDATE services SET price = price + 100 WHERE id = 1` каталог показал `400.00`, а `unit_price` в уже созданной строке остался `300.00`. Изменение было отменено (`ROLLBACK`), тестовые данные не поменялись.

---

## Реализация базы данных

База называется `wheel_of_fortune`. Скрипты лежат в корне репозитория и выполняются локально в PostgreSQL. Пароли в репозиторий не записываются: подключение идёт через локального пользователя операционной системы.

Правило «не выдавать машину клиенту с неоплаченным штрафом» база сама не проверяет. Его выполняет сотрудник перед выдачей отдельным запросом. Запрос приведён ниже.

### Структура файлов

| Файл | Назначение |
|------|------------|
| `README.md` | Описание задачи, схема, диаграмма, проверки |
| `schema.sql` | Создание семи таблиц и ограничений |
| `seed.sql` | Очистка таблиц проекта и вставка тестовых данных |

### Используемые технологии

- PostgreSQL 16 (на этой машине — 16.5, Homebrew).
- SQL: `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`, `DEFAULT`, `SERIAL`.
- Расширение `btree_gist` и ограничение `EXCLUDE USING gist` для запрета пересечения аренд.

Расширение создаётся командой в `schema.sql`. У роли, которой создаётся база, должно быть право `CREATE` на базу. В локальной установке команда выполнилась без дополнительных прав.

### Как создать базу и загрузить данные

Из корня проекта:

```bash
createdb wheel_of_fortune
psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -f schema.sql
psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -f seed.sql
```

`schema.sql` удаляет только семь таблиц этого проекта, если они уже есть, и создаёт их заново. Другие базы не затрагиваются. `seed.sql` очищает эти таблицы и заполняет их заново внутри транзакции `BEGIN` / `COMMIT`.

Оба скрипта выполнены на локальном сервере без ошибок. Повторный запуск после заполнения тоже прошёл без ошибок.

Проверка списка таблиц:

```sql
\dt
```

В базе появляются `clients`, `cars`, `services`, `rentals`, `rental_services`, `returns`, `fines`.

---

## ER-диаграмма базы данных

На диаграмме те же семь таблиц и те же поля, что в `schema.sql`. Точные длины `VARCHAR` и `NUMERIC(10,2)` записаны в подписи полей: в типе Mermaid скобки не используются, иначе GitHub может не отрисовать диаграмму. Внешний вид на сайте GitHub из этой среды не открывался.

`UK` у пары `(rental_id, service_id)` на диаграмме не ставится на каждое поле отдельно: уникальна именно пара, а не каждое поле само по себе.

```mermaid
erDiagram
    clients ||--o{ rentals : "оформляет"
    cars ||--o{ rentals : "сдаётся"
    rentals ||--o{ rental_services : "включает"
    services ||--o{ rental_services : "добавляется"
    rentals ||--o| returns : "закрывается"
    returns ||--o{ fines : "содержит"

    clients {
        serial id PK
        varchar full_name "VARCHAR(100) NOT NULL"
        varchar phone UK "VARCHAR(20) NOT NULL"
        varchar license_number UK "VARCHAR(20) NOT NULL"
        timestamp created_at "NOT NULL DEFAULT NOW()"
    }

    cars {
        serial id PK
        varchar brand "VARCHAR(50) NOT NULL"
        varchar model "VARCHAR(50) NOT NULL"
        varchar license_plate UK "VARCHAR(15) NOT NULL"
        numeric daily_price "NUMERIC(10,2) NOT NULL"
        varchar status "VARCHAR(20) NOT NULL"
    }

    rentals {
        serial id PK
        integer client_id FK "NOT NULL"
        integer car_id FK "NOT NULL"
        timestamp start_date "NOT NULL"
        timestamp end_date "NOT NULL"
        numeric total_price "NUMERIC(10,2) NOT NULL"
    }

    services {
        serial id PK
        varchar name "VARCHAR(100) NOT NULL"
        numeric price "NUMERIC(10,2) NOT NULL"
    }

    rental_services {
        serial id PK
        integer rental_id FK "NOT NULL"
        integer service_id FK "NOT NULL"
        integer quantity "NOT NULL"
        numeric unit_price "NUMERIC(10,2) NOT NULL"
    }

    returns {
        serial id PK
        integer rental_id FK,UK "NOT NULL"
        timestamp return_date "NOT NULL"
        integer fuel_level "NOT NULL"
        integer mileage "NOT NULL"
    }

    fines {
        serial id PK
        integer return_id FK "NOT NULL"
        varchar reason "VARCHAR(100) NOT NULL"
        numeric amount "NUMERIC(10,2) NOT NULL"
        timestamp paid_at "NULL, если не оплачен"
    }
```

---

## Количество тестовых записей

Снимок данных зафиксирован на **2026-12-01 12:00:00**. От этой даты зависят статусы машин и то, какие аренды ещё не завершены.

Запрос `COUNT(*)` выполнен в базе `wheel_of_fortune` после `seed.sql`:

| Таблица | Записей |
|---------|--------:|
| `clients` | 20 |
| `cars` | 20 |
| `rentals` | 40 |
| `services` | 8 |
| `rental_services` | 50 |
| `returns` | 30 |
| `fines` | 20 |

Всего 188 строк.

В справочнике `services` восемь записей, а не двадцать. Это короткий каталог услуг, а не журнал операций. Услуг в прокате немного: навигатор, детское кресло, детское кресло для кота, зимняя резина, дополнительный водитель, расширенная страховка, Wi-Fi роутер и багажник на крышу. В договорах эти услуги используются много раз: в `rental_services` 50 строк.

### Особенности тестовых данных

- **Неоплаченный штраф** — это `paid_at IS NULL`. Таких штрафов 9, оплаченных 11.
- **Машины без аренд:** Honda Civic (`К567ХЦ77`, свободна) и Mitsubishi Outlander (`М890ЧШ77`, на ремонте).
- **Границы периода:** договоры 3 и 19 начинаются ровно `2026-11-01 00:00:00`. Договор 4 начинается ровно `2026-12-01 00:00:00`.
- **Разная нагрузка:** у машин от 0 до 4 договоров и разная сумма `total_price`.
- **Незавершённые аренды:** 10 договоров без акта возврата. Три из них идут в момент снимка (машины 1, 7 и 11 в статусе `rented`). Остальные семь начинаются позже, поэтому машины пока свободны.
- **Завершённые аренды:** 30 договоров, у каждого есть один акт возврата.
- **Несколько услуг в договоре:** 14 договоров. Есть договор с тремя услугами и строка с `quantity = 2` (два детских кресла).
- **Договоры без услуг:** 7 договоров (номера 6, 11, 16, 20, 28, 33, 37).
- **Возвраты и штрафы:** у 18 актов есть штрафы, у 12 штрафов нет. У двух актов штрафа два.
- **Статусы машин на дату снимка:** `rented` — 3, `maintenance` — 1, `available` — 16.
- Итог договора посчитан так: число суток × цена машины за сутки + сумма `unit_price * quantity`. Сверка с данными не нашла расхождений.
- Клиенты с неоплаченным штрафом после этого штрафа новую машину не получали. Проверочный запрос таких случаев вернул 0 строк.

`total_price` считается по суткам между `start_date` и `end_date`. Например, с 2 ноября 10:00 до 7 ноября 10:00 — это 5 суток.

---

## Проверка ограничений

Проверки выполнялись отдельными командами `BEGIN` / вставка. PostgreSQL отклонял строку, транзакция не сохранялась. После проверок число строк не изменилось: 40 договоров, 20 машин, 30 возвратов. Затем `schema.sql` и `seed.sql` были выполнены ещё раз, чтобы база снова совпадала со скриптами.

### Проверка 1. FOREIGN KEY

Договор с несуществующим клиентом. Машина 19 в данных свободна, чтобы ошибка возникла именно из-за клиента, а не из-за пересечения дат.

```sql
INSERT INTO rentals (client_id, car_id, start_date, end_date, total_price)
VALUES (999, 19, TIMESTAMP '2026-12-02 10:00:00', TIMESTAMP '2026-12-03 10:00:00', 3800.00);
```

Ответ PostgreSQL:

```text
ERROR:  insert or update on table "rentals" violates foreign key constraint "rentals_client_id_fkey"
DETAIL:  Key (client_id)=(999) is not present in table "clients".
```

Сработало ограничение `rentals_client_id_fkey`. Строка не добавлена.

### Проверка 2. UNIQUE

Автомобиль с уже существующим государственным номером Toyota Camry.

```sql
INSERT INTO cars (brand, model, license_plate, daily_price, status)
VALUES ('Test', 'Car', 'А123ВС77', 1000.00, 'available');
```

Ответ PostgreSQL:

```text
ERROR:  duplicate key value violates unique constraint "cars_license_plate_key"
DETAIL:  Key (license_plate)=(А123ВС77) already exists.
```

Сработало ограничение `cars_license_plate_key`. Строка не добавлена.

### Дополнительные проверки

Пересечение аренды машины 1, которая уже занята с 1 по 6 декабря:

```sql
INSERT INTO rentals (client_id, car_id, start_date, end_date, total_price)
VALUES (19, 1, TIMESTAMP '2026-12-02 10:00:00', TIMESTAMP '2026-12-03 10:00:00', 4500.00);
```

```text
ERROR:  conflicting key value violates exclusion constraint "rentals_no_overlapping_periods"
```

Отрицательная стоимость договора:

```sql
INSERT INTO rentals (client_id, car_id, start_date, end_date, total_price)
VALUES (19, 19, TIMESTAMP '2026-12-02 10:00:00', TIMESTAMP '2026-12-03 10:00:00', -1.00);
```

```text
ERROR:  new row for relation "rentals" violates check constraint "rentals_total_price_check"
```

Уровень топлива 150:

```sql
INSERT INTO returns (rental_id, return_date, fuel_level, mileage)
VALUES (4, TIMESTAMP '2026-12-06 00:00:00', 150, 100);
```

```text
ERROR:  new row for relation "returns" violates check constraint "returns_fuel_level_check"
```

Второй акт возврата по договору 1:

```sql
INSERT INTO returns (rental_id, return_date, fuel_level, mileage)
VALUES (1, TIMESTAMP '2026-09-04 10:00:00', 50, 200);
```

```text
ERROR:  duplicate key value violates unique constraint "returns_rental_id_key"
DETAIL:  Key (rental_id)=(1) already exists.
```

### Проверка перед выдачей машины

Это не ограничение базы. Перед новым договором сотрудник выполняет запрос. Для клиента с номером 1 (Иванов Пётр Сергеевич) результат `true`: есть неоплаченный штраф. Для клиента 3 (Кузнецов Илья Андреевич) результат `false`: его штраф оплачен, поэтому договор с 1 декабря ему оформлен.

```sql
SELECT EXISTS (
    SELECT 1
    FROM rentals r
    JOIN returns ret ON ret.rental_id = r.id
    JOIN fines f ON f.return_id = ret.id
    WHERE r.client_id = 1
      AND f.paid_at IS NULL
) AS has_unpaid_fines;
```

Если запрос вернул `true`, машину не выдают.

---

## Результаты выполнения SQL-запросов

Количество строк — в таблице выше. Ниже запросы, которыми проверялись учебные ситуации. Результаты сняты с загруженной базы.

Машины, которые ни разу не сдавались:

```sql
SELECT c.id, c.brand, c.model, c.license_plate, c.status
FROM cars c
LEFT JOIN rentals r ON r.car_id = c.id
WHERE r.id IS NULL
ORDER BY c.id;
```

Результат: Honda Civic и Mitsubishi Outlander.

Договоры без акта возврата: 10 строк, номера 4, 8, 11, 17, 20, 22, 23, 31, 33, 40.

Неоплаченные штрафы есть у восьми клиентов: Иванов, Смирнова, Попова, Соколов, Морозов, Алексеев (два штрафа), Голубева, Орлов.

Договоры с несколькими услугами: 14. Договоры без услуг: 7.

Число договоров по машинам разное: 4, 3, 2, 1 или 0. Суммы `total_price` по машинам тоже разные, от 0 до 87250.00 за всю историю тестовых данных.

---

## Пример будущего отчёта

Вопрос из первого задания: какая машина принесла больше всего выручки за последний месяц и сколько раз её брали.

Для тестовых данных «последний месяц» — **ноябрь 2026**. Договор попадает в месяц по **дате начала** `start_date`: с `2026-11-01 00:00:00` включительно до `2026-12-01 00:00:00` не включая эту секунду.

Поэтому договор 3 (старт ровно 1 ноября) в ноябрь входит, а договор 4 (старт ровно 1 декабря) — уже нет. Договор 23 начался 28 ноября и заканчивается 3 декабря: в ноябрьский отчёт он входит целиком, по зафиксированной стоимости, хотя акт возврата ещё не создан.

Выручка здесь — сумма `rentals.total_price`, то есть стоимость, записанная в договоре. Это не сумма денег, которые фактически пришли в кассу. Штрафы в эту выручку не входят.

```sql
SELECT c.brand,
       c.model,
       c.license_plate,
       COUNT(r.id) AS rental_count,
       SUM(r.total_price) AS revenue
FROM cars c
JOIN rentals r ON r.car_id = c.id
WHERE r.start_date >= TIMESTAMP '2026-11-01 00:00:00'
  AND r.start_date < TIMESTAMP '2026-12-01 00:00:00'
GROUP BY c.id
ORDER BY revenue DESC
LIMIT 1;
```

Результат запроса:

| brand | model | license_plate | rental_count | revenue |
|-------|-------|---------------|-------------:|--------:|
| Mercedes-Benz | C 200 | Р567УФ77 | 2 | 87250.00 |

Это договоры 26 и 27: 48700.00 и 38550.00. Следующая по выручке машина ноября — BMW 320i, 28950.00 за один договор.
