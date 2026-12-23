-- Увеличенный набор для сравнения планов на копии базы.
-- Запускать только в wheel_of_fortune_bench, не в основной учебной базе.
--
-- Как получить копию и загрузить набор:
--   dropdb --if-exists wheel_of_fortune_bench
--   createdb -T wheel_of_fortune wheel_of_fortune_bench
--   psql -d wheel_of_fortune_bench -v ON_ERROR_STOP=1 -f dz6/enlarge_bench.sql
--
-- Скрипт добавляет 500 машин и по 40 непересекающихся договоров на каждую.
-- Итого +20000 договоров. Даты размазаны с 2024-01-01, шаг 7 дней.

BEGIN;

INSERT INTO cars (brand, model, license_plate, daily_price, status)
SELECT
    'Bench',
    'Car' || g,
    'B' || lpad(g::text, 6, '0'),
    3000.00,
    'available'
FROM generate_series(1, 500) AS g;

INSERT INTO rentals (client_id, car_id, start_date, end_date, total_price)
SELECT
    1,
    c.id,
    TIMESTAMP '2024-01-01 10:00:00' + ((n - 1) * INTERVAL '7 days'),
    TIMESTAMP '2024-01-01 10:00:00' + ((n - 1) * INTERVAL '7 days') + INTERVAL '2 days',
    6000.00
FROM cars AS c
CROSS JOIN generate_series(1, 40) AS n
WHERE c.brand = 'Bench';

COMMIT;

ANALYZE rentals;
ANALYZE cars;
ANALYZE clients;
