-- Запросы для администратора сервиса «Колесо Фортуны».
-- База: wheel_of_fortune, данные из schema.sql и seed.sql.
-- Снимок данных: 2026-12-01 12:00:00.
--
-- Запуск:
--   psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -f queries.sql
--
-- Для страницы в ДЗ 7 берётся результат запроса 1:
-- список последних договоров аренды.

-- =============================================================================
-- 1. Список последних договоров
-- Сотрудник видит, кого недавно оформили: клиент, машина, даты и сумма.
-- Данные из rentals, clients и cars.
-- Сортировка: сначала более поздняя дата начала, при равенстве — больший id.
-- Ожидается 10 строк. Первая строка — договор 40 (старт 2026-12-20),
-- последняя в списке — договор 23 (старт 2026-11-28).
-- Этот результат пойдёт на страницу списка договоров в ДЗ 7.
-- =============================================================================

SELECT
    r.id AS rental_id,
    cl.full_name,
    cl.phone,
    ca.brand,
    ca.model,
    ca.license_plate,
    r.start_date,
    r.end_date,
    r.total_price
FROM rentals AS r
JOIN clients AS cl ON cl.id = r.client_id
JOIN cars AS ca ON ca.id = r.car_id
ORDER BY r.start_date DESC, r.id DESC
LIMIT 10;

-- =============================================================================
-- 2. Поиск автомобиля по фрагменту названия и статусу
-- Сотрудник ищет машину по марке или модели и оставляет только нужный статус.
-- Входные значения этого запуска: фрагмент «kia», статус «available».
-- Ожидаются 2 строки: Kia Rio (id 2) и Kia Sportage (id 12).
--
-- Второй запуск для сравнения, тот же статус, другой фрагмент — «toyota»:
--   AND (ca.brand ILIKE '%toyota%' OR ca.model ILIKE '%toyota%')
--   AND ca.status = 'available'
-- Обе Toyota в тестовых данных сейчас в статусе rented, поэтому строк 0.
-- Поиск меняется из-за фрагмента текста, а не из-за сортировки.
-- =============================================================================

SELECT
    ca.id AS car_id,
    ca.brand,
    ca.model,
    ca.license_plate,
    ca.daily_price,
    ca.status
FROM cars AS ca
WHERE (ca.brand ILIKE '%kia%' OR ca.model ILIKE '%kia%')
  AND ca.status = 'available'
ORDER BY ca.brand, ca.model, ca.id;

-- =============================================================================
-- 3. Карточка операций по договорам: статус, длительность и штрафы
-- Сотрудник видит, возвращена ли машина, сколько суток длится выдача
-- и есть ли штрафы.
-- Контрольная дата для открытых договоров: 2026-12-01 12:00:00.
-- Если акта возврата нет (return_date IS NULL) и выдача уже началась,
-- длительность считается до контрольной даты, статус «На руках».
-- Если выдача ещё не началась, статус «Ещё не началась», длительность 0.
-- Если акт есть, статус «Возвращён», длительность от старта до return_date.
-- COALESCE подставляет 0, когда штрафов нет, и текст «нет данных»,
-- когда уровень топлива ещё не измеряли.
-- Ожидается 40 строк.
-- NULL: договоры 4, 23 и 31 — «На руках»; 8, 11, 17, 20, 22, 33, 40 —
-- «Ещё не началась». У них fines_total = 0 и fuel_level = «нет данных».
-- Значение есть: договор 1 — «Возвращён», 3.00 суток, штраф 2200.00,
-- топливо замерено.
-- =============================================================================

SELECT
    r.id AS rental_id,
    cl.full_name,
    ca.brand,
    ca.model,
    ca.license_plate,
    r.start_date,
    ret.return_date,
    CASE
        WHEN ret.return_date IS NULL
             AND r.start_date > TIMESTAMP '2026-12-01 12:00:00'
            THEN 'Ещё не началась'
        WHEN ret.return_date IS NULL
            THEN 'На руках'
        ELSE 'Возвращён'
    END AS rental_status,
    CASE
        WHEN ret.return_date IS NULL
             AND r.start_date > TIMESTAMP '2026-12-01 12:00:00'
            THEN 0.00
        WHEN ret.return_date IS NULL
            THEN ROUND(
                (EXTRACT(EPOCH FROM (TIMESTAMP '2026-12-01 12:00:00' - r.start_date)) / 86400)::numeric,
                2
            )
        ELSE ROUND(
            (EXTRACT(EPOCH FROM (ret.return_date - r.start_date)) / 86400)::numeric,
            2
        )
    END AS duration_days,
    COALESCE(SUM(f.amount), 0) AS fines_total,
    COALESCE(CAST(ret.fuel_level AS VARCHAR), 'нет данных') AS fuel_level
FROM rentals AS r
JOIN clients AS cl ON cl.id = r.client_id
JOIN cars AS ca ON ca.id = r.car_id
LEFT JOIN returns AS ret ON ret.rental_id = r.id
LEFT JOIN fines AS f ON f.return_id = ret.id
GROUP BY
    r.id,
    cl.full_name,
    ca.brand,
    ca.model,
    ca.license_plate,
    r.start_date,
    ret.return_date,
    ret.fuel_level
ORDER BY r.id;
