-- Индекс для условия по дате начала договора.

CREATE INDEX rentals_start_date_idx ON rentals (start_date);
ANALYZE rentals;
