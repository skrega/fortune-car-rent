-- Схема базы «Колесо Фортуны» (учебный проект, PostgreSQL).
-- Скрипт рассчитан на пустую или уже созданную базу wheel_of_fortune.
-- Повторный запуск удаляет только семь таблиц этого проекта и создаёт их заново.

SET client_min_messages TO WARNING;

DROP TABLE IF EXISTS fines CASCADE;
DROP TABLE IF EXISTS returns CASCADE;
DROP TABLE IF EXISTS rental_services CASCADE;
DROP TABLE IF EXISTS rentals CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS cars CASCADE;
DROP TABLE IF EXISTS clients CASCADE;

-- Нужно для ограничения EXCLUDE: равенство car_id вместе с диапазоном дат.
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- Клиенты
CREATE TABLE clients (
    id              SERIAL          PRIMARY KEY,
    full_name       VARCHAR(100)    NOT NULL,
    phone           VARCHAR(20)     NOT NULL,
    license_number  VARCHAR(20)     NOT NULL,
    created_at      TIMESTAMP       NOT NULL DEFAULT NOW(),
    CONSTRAINT clients_phone_key UNIQUE (phone),
    CONSTRAINT clients_license_number_key UNIQUE (license_number)
);

-- Автомобили
CREATE TABLE cars (
    id              SERIAL          PRIMARY KEY,
    brand           VARCHAR(50)     NOT NULL,
    model           VARCHAR(50)     NOT NULL,
    license_plate   VARCHAR(15)     NOT NULL,
    daily_price     NUMERIC(10,2)   NOT NULL,
    status          VARCHAR(20)     NOT NULL,
    CONSTRAINT cars_license_plate_key UNIQUE (license_plate),
    CONSTRAINT cars_daily_price_check CHECK (daily_price > 0),
    CONSTRAINT cars_status_check CHECK (status IN ('available', 'rented', 'maintenance'))
);

-- Справочник дополнительных услуг (текущая цена каталога)
CREATE TABLE services (
    id      SERIAL          PRIMARY KEY,
    name    VARCHAR(100)    NOT NULL,
    price   NUMERIC(10,2)   NOT NULL,
    CONSTRAINT services_price_check CHECK (price >= 0)
);

-- Договоры аренды.
-- total_price фиксируется при оформлении и не пересчитывается, если цены в справочнике изменятся.
-- Периоды одной машины не пересекаются: следующий договор может начаться ровно в момент окончания предыдущего.
CREATE TABLE rentals (
    id           SERIAL          PRIMARY KEY,
    client_id    INTEGER         NOT NULL,
    car_id       INTEGER         NOT NULL,
    start_date   TIMESTAMP       NOT NULL,
    end_date     TIMESTAMP       NOT NULL,
    total_price  NUMERIC(10,2)   NOT NULL DEFAULT 0,
    CONSTRAINT rentals_client_id_fkey FOREIGN KEY (client_id) REFERENCES clients (id),
    CONSTRAINT rentals_car_id_fkey FOREIGN KEY (car_id) REFERENCES cars (id),
    CONSTRAINT rentals_end_after_start_check CHECK (end_date > start_date),
    CONSTRAINT rentals_total_price_check CHECK (total_price >= 0),
    CONSTRAINT rentals_no_overlapping_periods EXCLUDE USING gist (
        car_id WITH =,
        tsrange(start_date, end_date, '[)') WITH &&
    )
);

-- Услуги в договоре (связь M:N).
-- unit_price — цена услуги на момент оформления, quantity — сколько таких услуг добавили.
CREATE TABLE rental_services (
    id           SERIAL          PRIMARY KEY,
    rental_id    INTEGER         NOT NULL,
    service_id   INTEGER         NOT NULL,
    quantity     INTEGER         NOT NULL,
    unit_price   NUMERIC(10,2)   NOT NULL,
    CONSTRAINT rental_services_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rentals (id),
    CONSTRAINT rental_services_service_id_fkey FOREIGN KEY (service_id) REFERENCES services (id),
    CONSTRAINT rental_services_quantity_check CHECK (quantity > 0),
    CONSTRAINT rental_services_unit_price_check CHECK (unit_price >= 0),
    CONSTRAINT rental_services_rental_service_key UNIQUE (rental_id, service_id)
);

-- Акт возврата. До возврата строки нет. У одного договора не больше одного акта.
CREATE TABLE returns (
    id           SERIAL      PRIMARY KEY,
    rental_id    INTEGER     NOT NULL,
    return_date  TIMESTAMP   NOT NULL DEFAULT NOW(),
    fuel_level   INTEGER     NOT NULL,
    mileage      INTEGER     NOT NULL,
    CONSTRAINT returns_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rentals (id),
    CONSTRAINT returns_rental_id_key UNIQUE (rental_id),
    CONSTRAINT returns_fuel_level_check CHECK (fuel_level BETWEEN 0 AND 100),
    CONSTRAINT returns_mileage_check CHECK (mileage >= 0)
);

-- Штрафы. paid_at IS NULL — штраф ещё не оплачен.
CREATE TABLE fines (
    id          SERIAL          PRIMARY KEY,
    return_id   INTEGER         NOT NULL,
    reason      VARCHAR(100)    NOT NULL,
    amount      NUMERIC(10,2)   NOT NULL,
    paid_at     TIMESTAMP       DEFAULT NULL,
    CONSTRAINT fines_return_id_fkey FOREIGN KEY (return_id) REFERENCES returns (id),
    CONSTRAINT fines_amount_check CHECK (amount > 0)
);
