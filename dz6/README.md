# ДЗ 6. Импорт CSV, выгрузка отчёта и сравнение индекса

## Что требовалось

1. Подготовить CSV и загрузить новые строки в одну таблицу. Посчитать строки до и после. Отдельно показать отказ из-за неверной строки.
2. Выполнить один отчёт из ДЗ 4 и сохранить результат в CSV.
3. На копии базы увеличить набор данных, снять `EXPLAIN ANALYZE` до и после индекса по тому же запросу.
4. Сохранить CSV, порядок импорта, способ увеличить данные, SQL запроса и индекса, планы и вывод.

## Что сделано

| Материал | Файл |
|----------|------|
| Успешный CSV | `clients_import.csv` — 5 новых клиентов |
| Некорректный CSV | `rentals_bad_import.csv` — договор с `client_id = 999` |
| Выгрузка отчёта | `monthly_report.csv` — отчёт 1 из ДЗ 4 |
| Увеличение набора | `enlarge_bench.sql` |
| SQL отчёта | `report_query.sql` |
| SQL индекса | `create_index.sql` |
| План до индекса | `plan_before_index.txt` |
| План после индекса | `plan_after_index.txt` |

## 1. Импорт новых клиентов

Таблица: `clients`.  
Кодировка: UTF-8. Разделитель: запятая. Первая строка — заголовок.  
Столбцы: `full_name`, `phone`, `license_number`, `created_at`.  
Внешних ключей в этой таблице нет. Телефоны и номера ВУ новые, с исходными данными не пересекаются.

Порядок:

```bash
cd /Users/andrievichregina/Desktop/myPetProjects/fortune-car-rent

psql -d wheel_of_fortune -c "SELECT COUNT(*) AS clients_before FROM clients;"

psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -c "\copy clients (full_name, phone, license_number, created_at) FROM 'dz6/clients_import.csv' WITH (FORMAT csv, HEADER true, DELIMITER ',', ENCODING 'UTF8')"

psql -d wheel_of_fortune -c "SELECT COUNT(*) AS clients_after FROM clients;"
```

Фактический результат:

- до загрузки: **20** строк;
- команда: `COPY 5`;
- после загрузки: **25** строк;
- добавлено **5** записей без учёта заголовка.

Проверочная строка после импорта:

| id | full_name | phone |
|----|-----------|-------|
| 21 | Егоров Максим Ильич | +79001110021 |

## 2. Ошибочный импорт

Отдельный файл `rentals_bad_import.csv` пытается вставить договор с клиентом `999`, которого нет в `clients`.

```bash
psql -d wheel_of_fortune -c "SELECT COUNT(*) AS rentals_before FROM rentals;"

psql -d wheel_of_fortune -c "\copy rentals (client_id, car_id, start_date, end_date, total_price) FROM 'dz6/rentals_bad_import.csv' WITH (FORMAT csv, HEADER true, DELIMITER ',', ENCODING 'UTF8')"

psql -d wheel_of_fortune -c "SELECT COUNT(*) AS rentals_after FROM rentals;"
```

Сообщение PostgreSQL:

```text
ERROR:  insert or update on table "rentals" violates foreign key constraint "rentals_client_id_fkey"
DETAIL:  Key (client_id)=(999) is not present in table "clients".
```

Причина: внешний ключ `rentals_client_id_fkey` не даёт сослаться на несуществующего клиента.  
Число договоров не изменилось: было **41**, осталось **41**.  
(41 — это исходные 40 из `seed.sql` плюс учебный договор из ДЗ 5.)

## 3. Экспорт отчёта из ДЗ 4

Взят отчёт «месяцы с 5 и более договорами».

```bash
psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -c "\copy (
SELECT
    DATE_TRUNC('month', r.start_date) AS month_start,
    COUNT(*) AS rental_count,
    SUM(r.total_price) AS revenue
FROM rentals AS r
WHERE r.start_date >= TIMESTAMP '2026-06-01 00:00:00'
  AND r.start_date < TIMESTAMP '2026-12-01 00:00:00'
GROUP BY DATE_TRUNC('month', r.start_date)
HAVING COUNT(*) >= 5
ORDER BY month_start
) TO 'dz6/monthly_report.csv' WITH (FORMAT csv, HEADER true, DELIMITER ',', ENCODING 'UTF8')"
```

Сверка с SQL:

- столбцы: `month_start`, `rental_count`, `revenue` — тот же порядок;
- строк данных: **4**;
- ноябрь: `2026-11-01 00:00:00`, `10`, `204700.00` — совпадает с результатом запроса.

## 4. Увеличенный набор и индекс

Запрос для сравнения — тот же отчёт. Ему помогает индекс по `rentals.start_date`, потому что в `WHERE` стоит фильтр по диапазону дат.

Как получить большую копию:

```bash
dropdb --if-exists wheel_of_fortune_bench
createdb -T wheel_of_fortune wheel_of_fortune_bench
psql -d wheel_of_fortune_bench -v ON_ERROR_STOP=1 -f dz6/enlarge_bench.sql
```

`enlarge_bench.sql` добавляет 500 машин марки `Bench` и по 40 непересекающихся договоров на каждую. Итого **+20000** договоров. После загрузки: 20041 договор и 520 машин. Затем выполняется `ANALYZE`.

Замер до индекса:

```bash
psql -d wheel_of_fortune_bench -f dz6/report_query.sql
psql -d wheel_of_fortune_bench -c "EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT) /* тот же SELECT */"
```

План сохранён в `plan_before_index.txt`. Доступ к `rentals`: **Seq Scan**. Из 20041 строки фильтр оставил 31, остальные 20010 отбросил. Время выполнения около **1.05 ms**.

Добавление индекса:

```bash
psql -d wheel_of_fortune_bench -v ON_ERROR_STOP=1 -f dz6/create_index.sql
```

План после индекса сохранён в `plan_after_index.txt`. Доступ к `rentals`: **Bitmap Index Scan** по `rentals_start_date_idx`, затем **Bitmap Heap Scan**. Индекс использован. Время выполнения около **0.07 ms**.

### Вывод

На большом наборе фильтр по полугоду читает малую долю строк. PostgreSQL выбрал индекс, потому что это дешевле полного прохода по таблице. На исходных 40 договорах индекс мог бы и не пригодиться: последовательное чтение маленькой таблицы тоже допустимо. Поэтому сравнение делалось на копии `wheel_of_fortune_bench`, а не на учебной базе.

## Как повторить всё

```bash
cd /Users/andrievichregina/Desktop/myPetProjects/fortune-car-rent

# при необходимости вернуть исходные данные ДЗ 2
# psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -f schema.sql
# psql -d wheel_of_fortune -v ON_ERROR_STOP=1 -f seed.sql
# затем снова прогнать transaction.sql, если нужен договор из ДЗ 5

psql -d wheel_of_fortune -c "SELECT COUNT(*) FROM clients;"
psql -d wheel_of_fortune -c "\copy clients (full_name, phone, license_number, created_at) FROM 'dz6/clients_import.csv' WITH (FORMAT csv, HEADER true, DELIMITER ',', ENCODING 'UTF8')"

psql -d wheel_of_fortune -c "\copy rentals (client_id, car_id, start_date, end_date, total_price) FROM 'dz6/rentals_bad_import.csv' WITH (FORMAT csv, HEADER true, DELIMITER ',', ENCODING 'UTF8')"

dropdb --if-exists wheel_of_fortune_bench
createdb -T wheel_of_fortune wheel_of_fortune_bench
psql -d wheel_of_fortune_bench -v ON_ERROR_STOP=1 -f dz6/enlarge_bench.sql
psql -d wheel_of_fortune_bench -c "EXPLAIN (ANALYZE, BUFFERS) SELECT DATE_TRUNC('month', start_date), COUNT(*), SUM(total_price) FROM rentals WHERE start_date >= TIMESTAMP '2026-06-01' AND start_date < TIMESTAMP '2026-12-01' GROUP BY 1 HAVING COUNT(*) >= 5 ORDER BY 1;"
psql -d wheel_of_fortune_bench -v ON_ERROR_STOP=1 -f dz6/create_index.sql
psql -d wheel_of_fortune_bench -c "EXPLAIN (ANALYZE, BUFFERS) SELECT DATE_TRUNC('month', start_date), COUNT(*), SUM(total_price) FROM rentals WHERE start_date >= TIMESTAMP '2026-06-01' AND start_date < TIMESTAMP '2026-12-01' GROUP BY 1 HAVING COUNT(*) >= 5 ORDER BY 1;"
```
