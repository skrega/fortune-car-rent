-- Отчёт из ДЗ 4: месяцы с 5 и более договорами.
-- Этот же запрос используется для сравнения планов до и после индекса.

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
