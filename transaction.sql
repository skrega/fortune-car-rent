-- Операция сотрудника: оформить договор аренды и добавить услугу.
-- База: wheel_of_fortune. Одно подключение psql, два разных договора.
--
-- Запуск всего файла:
--   psql -d wheel_of_fortune -f transaction.sql
--
-- Сценарий А сохраняет договор. Повторный запуск файла упрётся в запрет
-- пересечения дат. Сценарий Б откатывается и данных не оставляет.
--
-- Сценарий А
-- Клиент 15, Виноградов Андрей Юрьевич, неоплаченных штрафов нет.
-- Машина 19, Honda Civic, номер К567ХЦ77, 3800.00 за сутки, статус available.
-- Период: 2027-03-01 10:00:00 — 2027-03-04 10:00:00, это 3 суток.
-- Услуга 1, навигатор, 300.00.
-- Итог договора: 3 * 3800.00 + 300.00 = 11700.00.
--
-- Сценарий Б
-- Клиент 16, Белова Светлана Петровна, неоплаченных штрафов нет.
-- Машина 18, Volkswagen Tiguan, номер Е234ТУ77, 6000.00 за сутки.
-- Период: 2027-04-01 10:00:00 — 2027-04-03 10:00:00, это 2 суток, итог 12000.00.
-- Второй шаг ссылается на услугу 999, которой нет в справочнике.

\set ON_ERROR_STOP on

-- =============================================================================
-- Сценарий А. Успешное оформление
-- =============================================================================

\echo '=== А. Состояние до BEGIN ==='
SELECT
    r.id AS rental_id,
    r.total_price,
    rs.service_id,
    rs.unit_price
FROM rentals AS r
LEFT JOIN rental_services AS rs ON rs.rental_id = r.id
WHERE r.car_id = 19
  AND r.start_date = TIMESTAMP '2027-03-01 10:00:00';

BEGIN;

INSERT INTO rentals (client_id, car_id, start_date, end_date, total_price)
VALUES (
    15,
    19,
    TIMESTAMP '2027-03-01 10:00:00',
    TIMESTAMP '2027-03-04 10:00:00',
    11700.00
)
RETURNING id AS new_rental_id
\gset

INSERT INTO rental_services (rental_id, service_id, quantity, unit_price)
VALUES (:new_rental_id, 1, 1, 300.00);

COMMIT;

\echo '=== А. Состояние после COMMIT ==='
SELECT
    r.id AS rental_id,
    r.client_id,
    r.car_id,
    r.start_date,
    r.end_date,
    r.total_price,
    rs.service_id,
    rs.quantity,
    rs.unit_price
FROM rentals AS r
JOIN rental_services AS rs ON rs.rental_id = r.id
WHERE r.car_id = 19
  AND r.start_date = TIMESTAMP '2027-03-01 10:00:00';

-- =============================================================================
-- Сценарий Б. Ошибка на втором шаге и откат
-- ON_ERROR_STOP выключен, чтобы после ошибки в этом же сеансе выполнить ROLLBACK.
-- =============================================================================

\set ON_ERROR_STOP off

\echo '=== Б. Состояние до BEGIN ==='
SELECT
    r.id AS rental_id,
    rs.id AS rental_service_id
FROM rentals AS r
LEFT JOIN rental_services AS rs ON rs.rental_id = r.id
WHERE r.car_id = 18
  AND r.start_date = TIMESTAMP '2027-04-01 10:00:00';

BEGIN;

INSERT INTO rentals (client_id, car_id, start_date, end_date, total_price)
VALUES (
    16,
    18,
    TIMESTAMP '2027-04-01 10:00:00',
    TIMESTAMP '2027-04-03 10:00:00',
    12000.00
)
RETURNING id AS failed_rental_id
\gset

\echo '=== Б. Первое изменение ещё не зафиксировано ==='
SELECT
    r.id AS rental_id,
    r.client_id,
    r.car_id,
    r.total_price,
    rs.id AS rental_service_id
FROM rentals AS r
LEFT JOIN rental_services AS rs ON rs.rental_id = r.id
WHERE r.id = :failed_rental_id;

\echo '=== Б. Второй шаг с несуществующей услугой ==='
INSERT INTO rental_services (rental_id, service_id, quantity, unit_price)
VALUES (:failed_rental_id, 999, 1, 300.00);

ROLLBACK;

\echo '=== Б. Состояние после ROLLBACK ==='
SELECT
    r.id AS rental_id,
    rs.id AS rental_service_id
FROM rentals AS r
LEFT JOIN rental_services AS rs ON rs.rental_id = r.id
WHERE r.car_id = 18
  AND r.start_date = TIMESTAMP '2027-04-01 10:00:00';

-- Результаты прогона 13 декабря 2026 на базе wheel_of_fortune.
--
-- Сценарий А, до BEGIN: 0 строк.
-- После COMMIT: договор 42, клиент 15, машина 19,
-- 2027-03-01 10:00:00 — 2027-03-04 10:00:00, сумма 11700.00,
-- услуга 1, количество 1, цена 300.00.
--
-- Сценарий Б, до BEGIN: 0 строк.
-- После первого INSERT, до ошибочного шага: договор 43, клиент 16,
-- машина 18, сумма 12000.00, услуги ещё нет.
-- Ошибка второго шага:
-- ERROR: insert or update on table "rental_services" violates foreign key constraint "rental_services_service_id_fkey"
-- DETAIL: Key (service_id)=(999) is not present in table "services".
-- После ROLLBACK: 0 строк. Договор 43 в базе не остался.
