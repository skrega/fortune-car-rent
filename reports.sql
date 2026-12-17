-- Отчёты для администратора сервиса «Колесо Фортуны».
-- База: wheel_of_fortune, данные из schema.sql и seed.sql.
--
-- Запуск:
--   psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -f reports.sql
--
-- Для страницы в ДЗ 7 берётся отчёт 1:
-- выручка и число договоров по месяцам.

-- =============================================================================
-- 1. Итоги по месяцам
-- Вопрос: в каких месяцах прокат заключил не меньше 5 договоров и на какую сумму?
-- В период входят договоры с началом от 2026-06-01 00:00:00 включительно
-- до 2026-12-01 00:00:00 не включая эту секунду.
-- Месяц группируется через DATE_TRUNC. HAVING оставляет месяцы с 5 и более договорами.
-- Контрольный результат: 4 строки — август, сентябрь, октябрь, ноябрь.
-- Ноябрь: 10 договоров, выручка 204700.00.
-- В ноябрь входят договоры 3 и 19: оба начинаются ровно 2026-11-01 00:00:00.
-- Договор 4 начинается ровно 2026-12-01 00:00:00 и в отчёт не попадает.
-- Июнь (1 договор) и июль (2 договора) отсекаются через HAVING.
-- Этот отчёт пойдёт на страницу в ДЗ 7.
-- =============================================================================

SELECT
    DATE_TRUNC('month', r.start_date) AS month_start,
    COUNT(*) AS rental_count,
    SUM(r.total_price) AS revenue
FROM rentals AS r
WHERE r.start_date >= TIMESTAMP '2026-06-01 00:00:00'
  AND r.start_date < TIMESTAMP '2026-12-01 00:00:00'
GROUP BY DATE_TRUNC('month', r.start_date)
HAVING COUNT(*) >= 5
ORDER BY month_start;

-- =============================================================================
-- 2. Просрочки выше средней
-- Вопрос: какие уже выданные машины к концу 2026-12-06 просрочены сильнее,
-- чем в среднем по такой же выборке?
-- Контрольный момент зафиксирован: 2026-12-07 00:00:00, это конец дня 2026-12-06.
-- Берутся договоры, начатые раньше этого момента, у которых плановый конец уже прошёл.
-- Фактического возврата ещё нет либо он позже планового конца.
-- Просрочка в сутках считается от планового конца до контрольного момента.
-- Средняя считается подзапросом по этой же выборке.
-- Контрольный результат: одна строка, договор 23.
-- Плановый конец 2026-12-03 10:00:00, возврата нет.
-- 2026-12-07 00:00:00 минус 2026-12-03 10:00:00 = 86 часов = 3.58 суток.
-- Это больше средней просрочки по трём машинам (договоры 4, 23 и 31), она равна 2.08 суток.
-- Отдельная проверка: в данных нет возврата после контрольного момента.
-- У всех закрытых договоров return_date совпадает с плановым концом и раньше 2026-12-07.
-- =============================================================================

SELECT
    r.id AS rental_id,
    cl.full_name,
    ca.brand,
    ca.model,
    ca.license_plate,
    r.end_date,
    ret.return_date,
    ROUND(
        (EXTRACT(EPOCH FROM (TIMESTAMP '2026-12-07 00:00:00' - r.end_date)) / 86400)::numeric,
        2
    ) AS overdue_days
FROM rentals AS r
JOIN clients AS cl ON cl.id = r.client_id
JOIN cars AS ca ON ca.id = r.car_id
LEFT JOIN returns AS ret ON ret.rental_id = r.id
WHERE r.start_date < TIMESTAMP '2026-12-07 00:00:00'
  AND r.end_date < TIMESTAMP '2026-12-07 00:00:00'
  AND (ret.return_date IS NULL OR ret.return_date > r.end_date)
  AND (EXTRACT(EPOCH FROM (TIMESTAMP '2026-12-07 00:00:00' - r.end_date)) / 86400) > (
      SELECT AVG(EXTRACT(EPOCH FROM (TIMESTAMP '2026-12-07 00:00:00' - late.end_date)) / 86400)
      FROM rentals AS late
      LEFT JOIN returns AS late_return ON late_return.rental_id = late.id
      WHERE late.start_date < TIMESTAMP '2026-12-07 00:00:00'
        AND late.end_date < TIMESTAMP '2026-12-07 00:00:00'
        AND (late_return.return_date IS NULL OR late_return.return_date > late.end_date)
  )
ORDER BY overdue_days DESC, r.id;

-- =============================================================================
-- 3. Лента выдач и возвратов
-- Вопрос: что происходило с машинами по времени — выдача или фактический возврат?
-- Две выборки соединены через UNION ALL: у обеих строк одинаковые столбцы и типы.
-- Контрольный результат: 70 строк, из них 40 событий «Выдача» и 30 событий «Возврат».
-- Самое раннее событие — выдача договора 12, 2026-06-01 10:00:00, Volkswagen Polo.
-- Возврат по этому договору тоже есть: 2026-06-04 10:00:00.
-- =============================================================================

SELECT
    r.start_date AS event_time,
    'Выдача'::text AS event_type,
    r.id AS rental_id,
    ca.license_plate
FROM rentals AS r
JOIN cars AS ca ON ca.id = r.car_id

UNION ALL

SELECT
    ret.return_date AS event_time,
    'Возврат'::text AS event_type,
    r.id AS rental_id,
    ca.license_plate
FROM returns AS ret
JOIN rentals AS r ON r.id = ret.rental_id
JOIN cars AS ca ON ca.id = r.car_id

ORDER BY event_time, event_type, rental_id;
