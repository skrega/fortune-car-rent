const STORAGE_KEY = 'wheel_of_fortune_dz8';

const initialData = {
  clients: [
    { id: 1, full_name: 'Иванов Пётр Сергеевич', phone: '+79001110001' },
    { id: 2, full_name: 'Смирнова Анна Викторовна', phone: '+79001110002' },
    { id: 3, full_name: 'Кузнецов Илья Андреевич', phone: '+79001110003' },
    { id: 4, full_name: 'Попова Мария Олеговна', phone: '+79001110004' },
    { id: 5, full_name: 'Соколов Дмитрий Павлович', phone: '+79001110005' },
    { id: 6, full_name: 'Лебедева Елена Игоревна', phone: '+79001110006' },
    { id: 7, full_name: 'Козлов Артём Николаевич', phone: '+79001110007' },
    { id: 8, full_name: 'Новикова Ольга Сергеевна', phone: '+79001110008' },
    { id: 9, full_name: 'Морозов Никита Алексеевич', phone: '+79001110009' },
    { id: 10, full_name: 'Волкова Дарья Романовна', phone: '+79001110010' },
    { id: 11, full_name: 'Алексеев Сергей Дмитриевич', phone: '+79001110011' },
    { id: 12, full_name: 'Павлова Ирина Владимировна', phone: '+79001110012' },
    { id: 13, full_name: 'Семёнов Кирилл Евгеньевич', phone: '+79001110013' },
    { id: 14, full_name: 'Голубева Татьяна Максимовна', phone: '+79001110014' },
    { id: 15, full_name: 'Виноградов Андрей Юрьевич', phone: '+79001110015' },
    { id: 16, full_name: 'Белова Светлана Петровна', phone: '+79001110016' },
    { id: 17, full_name: 'Фёдоров Михаил Артёмович', phone: '+79001110017' },
    { id: 18, full_name: 'Михайлова Юлия Андреевна', phone: '+79001110018' },
    { id: 19, full_name: 'Орлов Роман Игоревич', phone: '+79001110019' },
    { id: 20, full_name: 'Зайцева Ксения Олеговна', phone: '+79001110020' },
  ],
  cars: [
    { id: 1, brand: 'Toyota', model: 'Camry', license_plate: 'А123ВС77', daily_price: 4500, status: 'rented' },
    { id: 2, brand: 'Kia', model: 'Rio', license_plate: 'В456ОР77', daily_price: 2800, status: 'available' },
    { id: 3, brand: 'Hyundai', model: 'Solaris', license_plate: 'С789ТК77', daily_price: 3000, status: 'available' },
    { id: 4, brand: 'Volkswagen', model: 'Polo', license_plate: 'Е012МН77', daily_price: 2700, status: 'available' },
    { id: 5, brand: 'Skoda', model: 'Octavia', license_plate: 'К345АВ77', daily_price: 3500, status: 'available' },
    { id: 6, brand: 'Renault', model: 'Logan', license_plate: 'М678СН77', daily_price: 2200, status: 'available' },
    { id: 7, brand: 'Lada', model: 'Vesta', license_plate: 'Н901ЕК77', daily_price: 2000, status: 'rented' },
    { id: 8, brand: 'BMW', model: '320i', license_plate: 'О234РТ77', daily_price: 9000, status: 'available' },
    { id: 9, brand: 'Mercedes-Benz', model: 'C 200', license_plate: 'Р567УФ77', daily_price: 9500, status: 'available' },
    { id: 10, brand: 'Audi', model: 'A4', license_plate: 'Т890ХЦ77', daily_price: 8500, status: 'available' },
    { id: 11, brand: 'Toyota', model: 'RAV4', license_plate: 'У123ЧШ77', daily_price: 5500, status: 'rented' },
    { id: 12, brand: 'Kia', model: 'Sportage', license_plate: 'Ф456ЩЭ77', daily_price: 5200, status: 'available' },
    { id: 13, brand: 'Hyundai', model: 'Creta', license_plate: 'Х789ЮЯ77', daily_price: 4800, status: 'available' },
    { id: 14, brand: 'Mazda', model: '6', license_plate: 'Я012АВ77', daily_price: 4000, status: 'available' },
    { id: 15, brand: 'Nissan', model: 'Qashqai', license_plate: 'А345СЕ77', daily_price: 4200, status: 'available' },
    { id: 16, brand: 'Ford', model: 'Focus', license_plate: 'В678КМ77', daily_price: 3100, status: 'available' },
    { id: 17, brand: 'Chevrolet', model: 'Cruze', license_plate: 'С901ОР77', daily_price: 2900, status: 'available' },
    { id: 18, brand: 'Volkswagen', model: 'Tiguan', license_plate: 'Е234ТУ77', daily_price: 6000, status: 'available' },
    { id: 19, brand: 'Honda', model: 'Civic', license_plate: 'К567ХЦ77', daily_price: 3800, status: 'available' },
    { id: 20, brand: 'Mitsubishi', model: 'Outlander', license_plate: 'М890ЧШ77', daily_price: 5600, status: 'maintenance' },
  ],
  services: [
    { id: 1, name: 'Навигатор', price: 300 },
    { id: 2, name: 'Детское кресло', price: 500 },
    { id: 3, name: 'Детское кресло для кота', price: 450 },
    { id: 4, name: 'Зимняя резина', price: 800 },
    { id: 5, name: 'Дополнительный водитель', price: 400 },
    { id: 6, name: 'Расширенная страховка', price: 1200 },
    { id: 7, name: 'Wi-Fi роутер', price: 250 },
    { id: 8, name: 'Багажник на крышу', price: 350 },
  ],

  unpaidFineClientIds: [1, 2, 4, 5, 9, 11, 14, 19],
  rentals: [
    { id: 40, client_id: 10, car_id: 18, start_date: '2026-12-20 10:00:00', end_date: '2026-12-23 10:00:00', total_price: 19650, has_return: false },
    { id: 11, client_id: 8, car_id: 3, start_date: '2026-12-18 11:00:00', end_date: '2026-12-21 11:00:00', total_price: 9000, has_return: false },
    { id: 33, client_id: 16, car_id: 12, start_date: '2026-12-12 16:00:00', end_date: '2026-12-15 16:00:00', total_price: 15600, has_return: false },
    { id: 20, client_id: 15, car_id: 6, start_date: '2026-12-09 08:00:00', end_date: '2026-12-12 08:00:00', total_price: 6600, has_return: false },
    { id: 8, client_id: 7, car_id: 2, start_date: '2026-12-08 09:00:00', end_date: '2026-12-11 09:00:00', total_price: 8750, has_return: false },
    { id: 22, client_id: 17, car_id: 7, start_date: '2026-12-06 10:00:00', end_date: '2026-12-08 10:00:00', total_price: 4800, has_return: false },
    { id: 17, client_id: 13, car_id: 5, start_date: '2026-12-05 12:00:00', end_date: '2026-12-08 12:00:00', total_price: 10950, has_return: false },
    { id: 31, client_id: 6, car_id: 11, start_date: '2026-12-01 08:00:00', end_date: '2026-12-05 08:00:00', total_price: 22500, has_return: false },
    { id: 4, client_id: 3, car_id: 1, start_date: '2026-12-01 00:00:00', end_date: '2026-12-06 00:00:00', total_price: 22800, has_return: false },
    { id: 23, client_id: 18, car_id: 7, start_date: '2026-11-28 10:00:00', end_date: '2026-12-03 10:00:00', total_price: 10950, has_return: false },
  ],
  rentalServices: [
    { id: 1, rental_id: 40, service_id: 6, quantity: 1, unit_price: 1200 },
    { id: 2, rental_id: 40, service_id: 3, quantity: 1, unit_price: 450 },
  ],
};

let state = loadState();

const els = {};
const combos = {};

const DEMO = {
  clientId: '16',
  carId: '19',
  serviceId: '1',
  startDate: '2027-03-10 10:00:00',
  endDate: '2027-03-13 10:00:00',
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (error) {
    console.warn('Не удалось прочитать localStorage', error);
  }
  return structuredClone(initialData);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Не удалось сохранить localStorage', error);
  }
}

function money(value) {
  return Number(value).toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(value) {
  const [datePart, timePart = '00:00:00'] = value.split(' ');
  const [y, m, d] = datePart.split('-');
  const [hh, mm] = timePart.split(':');
  return `${d}.${m}.${y} ${hh}:${mm}`;
}

function daysBetween(start, end) {
  const startMs = Date.parse(start.replace(' ', 'T'));
  const endMs = Date.parse(end.replace(' ', 'T'));
  return (endMs - startMs) / 86400000;
}

function findById(list, id) {
  return list.find((item) => item.id === Number(id));
}

function nextId(list) {
  return list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

function clientHasUnpaidFines(clientId) {
  return state.unpaidFineClientIds.includes(Number(clientId));
}

function getLatestRentals() {
  return [...state.rentals].sort((a, b) => {
    if (a.start_date === b.start_date) {
      return b.id - a.id;
    }
    return a.start_date < b.start_date ? 1 : -1;
  });
}

function rentalMatchesQuery(rental, query) {
  if (!query) {
    return true;
  }
  const client = findById(state.clients, rental.client_id);
  const car = findById(state.cars, rental.car_id);
  const haystack = [
    String(rental.id),
    client?.full_name,
    car?.brand,
    car?.model,
    car?.license_plate,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function rentalStatus(rental, car) {
  if (!rental.has_return && car.status === 'rented') {
    return { text: 'В аренде', className: 'badge--busy' };
  }
  if (!rental.has_return) {
    return { text: 'Без возврата', className: 'badge--open' };
  }
  return { text: 'Возвращён', className: 'badge--free' };
}

function cacheElements() {
  els.tbody = document.querySelector('#catalog tbody');
  els.search = document.querySelector('#search');
  els.searchEmpty = document.querySelector('#search-empty');
  els.searchReset = document.querySelector('#search-reset');
  els.form = document.querySelector('#booking-form');
  els.client = document.querySelector('#client');
  els.car = document.querySelector('#car');
  els.startDate = document.querySelector('#start_date');
  els.endDate = document.querySelector('#end_date');
  els.service = document.querySelector('#service');
  els.selection = document.querySelector('#selection-value');
  els.formError = document.querySelector('#form-error');
  els.formSuccess = document.querySelector('#form-success');
  els.submit = document.querySelector('#submit-rental');
  els.visualTitle = document.querySelector('#booking-visual-title');
  els.visualMeta = document.querySelector('#booking-visual-meta');
  els.sidebarCar = document.querySelector('#sidebar-car-text');
  els.fieldErrors = {
    client: document.querySelector('#error-client'),
    car: document.querySelector('#error-car'),
    start_date: document.querySelector('#error-start'),
    end_date: document.querySelector('#error-end'),
    service: document.querySelector('#error-service'),
  };
}

function clearFieldErrors() {
  Object.values(els.fieldErrors).forEach((node) => {
    if (node) {
      node.textContent = '';
    }
  });
  Object.values(combos).forEach((combo) => combo.setError(false));
  els.formError.hidden = true;
  els.formError.textContent = '';
}

function setFieldError(name, message) {
  if (els.fieldErrors[name]) {
    els.fieldErrors[name].textContent = message;
  }
  if (combos[name]) {
    combos[name].setError(Boolean(message));
  }
}

function carStatusLabel(status) {
  if (status === 'available') {
    return 'свободна';
  }
  if (status === 'rented') {
    return 'в аренде';
  }
  return 'на ремонте';
}

function carStatusBadge(status) {
  if (status === 'available') {
    return { text: 'свободна', className: 'combo__badge--ok' };
  }
  if (status === 'rented') {
    return { text: 'в аренде', className: 'combo__badge--busy' };
  }
  return { text: 'на ремонте', className: 'combo__badge--warn' };
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function storageToDisplay(value) {
  if (!value || !DATE_PATTERN.test(value)) {
    return '';
  }
  const [datePart, timePart = '00:00:00'] = value.split(' ');
  const [y, m, d] = datePart.split('-');
  const [hh, mm] = timePart.split(':');
  return `${d}.${m}.${y} ${hh}:${mm}`;
}

function displayToStorage(value) {
  const trimmed = value.trim().replace(/\s+/g, ' ');
  if (!trimmed) {
    return '';
  }

  const normalized = normalizeDateInput(trimmed);
  return normalized || '';
}

function normalizeDateInput(value) {
  const trimmed = value.trim().replace('T', ' ');
  if (DATE_PATTERN.test(trimmed)) {
    return trimmed;
  }

  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (iso) {
    return `${iso[1]}-${iso[2]}-${iso[3]} ${iso[4] || '10'}:${iso[5] || '00'}:${iso[6] || '00'}`;
  }

  const ru = trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})(?:[ ]+(\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (ru) {
    return `${ru[3]}-${ru[2]}-${ru[1]} ${ru[4] || '10'}:${ru[5] || '00'}:${ru[6] || '00'}`;
  }

  return null;
}

function maskDateTimeInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  let result = '';

  for (let i = 0; i < digits.length; i += 1) {
    if (i === 2 || i === 4) {
      result += '.';
    }
    if (i === 8) {
      result += ' ';
    }
    if (i === 10) {
      result += ':';
    }
    result += digits[i];
  }

  return result;
}

function parseStorageParts(value) {
  const storage = normalizeDateInput(value);
  if (!storage) {
    return null;
  }
  const [datePart, timePart] = storage.split(' ');
  const [year, month, day] = datePart.split('-').map(Number);
  const [hour, minute, second] = timePart.split(':').map(Number);
  return { year, month, day, hour, minute, second };
}

function toStorageFromParts(parts) {
  return `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)} ${pad2(parts.hour)}:${pad2(parts.minute)}:${pad2(parts.second || 0)}`;
}

function onComboChange(name) {
  if (els.fieldErrors[name]) {
    els.fieldErrors[name].textContent = '';
  }
  if (combos[name]) {
    combos[name].setError(false);
  }
  updateSelectionPreview();
}

const MONTH_NAMES = [
  'январь',
  'февраль',
  'март',
  'апрель',
  'май',
  'июнь',
  'июль',
  'август',
  'сентябрь',
  'октябрь',
  'ноябрь',
  'декабрь',
];

const WEEKDAYS = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

class DateField {
  constructor(root, options = {}) {
    this.root = root;
    this.input = root.querySelector('.date-field__input');
    this.icon = root.querySelector('.date-field__icon');
    this.popover = root.querySelector('.date-field__popover');
    this.hidden = root.querySelector('input[type="hidden"]');
    this.onChange = options.onChange || (() => {});
    this.open = false;
    this.viewYear = 2027;
    this.viewMonth = 3;
    this.tempHour = 10;
    this.tempMinute = 0;

    this.input.addEventListener('input', (event) => this.onMaskInput(event));
    this.input.addEventListener('blur', () => this.syncFromInput());
    this.input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.syncFromInput();
        this.close();
      }
      if (event.key === 'Escape') {
        this.close();
      }
    });

    this.icon.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (this.open) {
        this.close();
      } else {
        this.show();
      }
    });

    document.addEventListener('click', (event) => {
      if (!this.root.contains(event.target)) {
        this.close();
      }
    });
  }

  getValue() {
    return this.hidden.value;
  }

  setValue(value, { silent = false } = {}) {
    const storage = normalizeDateInput(String(value || '')) || '';
    this.hidden.value = storage;
    this.input.value = storageToDisplay(storage);
    if (!silent) {
      this.onChange(storage);
    }
  }

  clear({ silent = false } = {}) {
    this.hidden.value = '';
    this.input.value = '';
    if (!silent) {
      this.onChange('');
    }
  }

  setError(hasError) {
    this.root.classList.toggle('has-error', hasError);
  }

  onMaskInput(event) {
    const masked = maskDateTimeInput(event.target.value);
    event.target.value = masked;
    if (masked.length === 16) {
      const storage = displayToStorage(masked);
      if (storage) {
        this.hidden.value = storage;
        this.onChange(storage);
      }
    } else {
      this.hidden.value = '';
      this.onChange('');
    }
  }

  syncFromInput() {
    const masked = maskDateTimeInput(this.input.value);
    this.input.value = masked;
    if (!masked) {
      this.hidden.value = '';
      this.onChange('');
      return;
    }
    const storage = displayToStorage(masked);
    if (storage) {
      this.hidden.value = storage;
      this.input.value = storageToDisplay(storage);
      this.onChange(storage);
    }
  }

  show() {
    Object.values(combos).forEach((field) => {
      if (field !== this && typeof field.close === 'function') {
        field.close();
      }
    });

    const parts = parseStorageParts(this.hidden.value) || {
      year: 2027,
      month: 3,
      day: 10,
      hour: 10,
      minute: 0,
      second: 0,
    };
    this.viewYear = parts.year;
    this.viewMonth = parts.month;
    this.tempHour = parts.hour;
    this.tempMinute = parts.minute;

    this.open = true;
    this.root.classList.add('is-open');
    this.popover.hidden = false;
    this.icon.setAttribute('aria-expanded', 'true');
    this.renderCalendar();
  }

  close() {
    if (!this.open) {
      return;
    }
    this.open = false;
    this.root.classList.remove('is-open');
    this.popover.hidden = true;
    this.icon.setAttribute('aria-expanded', 'false');
  }

  renderCalendar() {
    const selected = parseStorageParts(this.hidden.value);
    const firstDay = new Date(this.viewYear, this.viewMonth - 1, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(this.viewYear, this.viewMonth, 0).getDate();
    const prevDays = new Date(this.viewYear, this.viewMonth - 1, 0).getDate();
    const today = new Date();

    const cells = [];
    for (let i = 0; i < 42; i += 1) {
      let day;
      let month = this.viewMonth;
      let year = this.viewYear;
      let muted = false;

      if (i < startOffset) {
        day = prevDays - startOffset + i + 1;
        month -= 1;
        muted = true;
        if (month < 1) {
          month = 12;
          year -= 1;
        }
      } else if (i >= startOffset + daysInMonth) {
        day = i - startOffset - daysInMonth + 1;
        month += 1;
        muted = true;
        if (month > 12) {
          month = 1;
          year += 1;
        }
      } else {
        day = i - startOffset + 1;
      }

      const isSelected =
        selected &&
        selected.year === year &&
        selected.month === month &&
        selected.day === day;
      const isToday =
        today.getFullYear() === year &&
        today.getMonth() + 1 === month &&
        today.getDate() === day;

      cells.push({ day, month, year, muted, isSelected, isToday });
    }

    this.popover.innerHTML = `
      <div class="calendar__head">
        <button type="button" class="calendar__nav" data-cal-nav="-1" aria-label="Предыдущий месяц">
          <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <p class="calendar__title">${MONTH_NAMES[this.viewMonth - 1]} ${this.viewYear}</p>
        <button type="button" class="calendar__nav" data-cal-nav="1" aria-label="Следующий месяц">
          <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="calendar__weekdays">
        ${WEEKDAYS.map((day) => `<span class="calendar__weekday">${day}</span>`).join('')}
      </div>
      <div class="calendar__grid">
        ${cells
          .map(
            (cell) => `
          <button
            type="button"
            class="calendar__day${cell.muted ? ' is-muted' : ''}${cell.isSelected ? ' is-selected' : ''}${cell.isToday ? ' is-today' : ''}"
            data-year="${cell.year}"
            data-month="${cell.month}"
            data-day="${cell.day}"
          >${cell.day}</button>
        `
          )
          .join('')}
      </div>
      <div class="calendar__time">
        <span>Часы</span>
        <input type="text" inputmode="numeric" maxlength="2" data-cal-hour value="${pad2(this.tempHour)}">
        <span>Минуты</span>
        <input type="text" inputmode="numeric" maxlength="2" data-cal-minute value="${pad2(this.tempMinute)}">
      </div>
      <div class="calendar__actions">
        <button type="button" class="calendar__btn-secondary" data-cal-today>Сегодня</button>
        <button type="button" class="calendar__btn-primary" data-cal-apply>Готово</button>
      </div>
    `;

    this.popover.querySelectorAll('[data-cal-nav]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        this.readTempTime();
        const delta = Number(button.getAttribute('data-cal-nav'));
        this.viewMonth += delta;
        if (this.viewMonth < 1) {
          this.viewMonth = 12;
          this.viewYear -= 1;
        }
        if (this.viewMonth > 12) {
          this.viewMonth = 1;
          this.viewYear += 1;
        }
        this.renderCalendar();
      });
    });

    this.popover.querySelectorAll('.calendar__day').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        this.readTempTime();
        const year = Number(button.getAttribute('data-year'));
        const month = Number(button.getAttribute('data-month'));
        const day = Number(button.getAttribute('data-day'));
        this.setValue(
          toStorageFromParts({
            year,
            month,
            day,
            hour: this.tempHour,
            minute: this.tempMinute,
            second: 0,
          })
        );
        this.viewYear = year;
        this.viewMonth = month;
        this.renderCalendar();
      });
    });

    const hourInput = this.popover.querySelector('[data-cal-hour]');
    const minuteInput = this.popover.querySelector('[data-cal-minute]');
    hourInput.addEventListener('input', () => {
      hourInput.value = hourInput.value.replace(/\D/g, '').slice(0, 2);
    });
    minuteInput.addEventListener('input', () => {
      minuteInput.value = minuteInput.value.replace(/\D/g, '').slice(0, 2);
    });

    this.popover.querySelector('[data-cal-today]').addEventListener('click', (event) => {
      event.stopPropagation();
      this.readTempTime();
      const now = new Date();
      this.setValue(
        toStorageFromParts({
          year: now.getFullYear(),
          month: now.getMonth() + 1,
          day: now.getDate(),
          hour: this.tempHour,
          minute: this.tempMinute,
          second: 0,
        })
      );
      this.viewYear = now.getFullYear();
      this.viewMonth = now.getMonth() + 1;
      this.renderCalendar();
    });

    this.popover.querySelector('[data-cal-apply]').addEventListener('click', (event) => {
      event.stopPropagation();
      this.readTempTime();
      const base = parseStorageParts(this.hidden.value) || {
        year: this.viewYear,
        month: this.viewMonth,
        day: 1,
      };
      this.setValue(
        toStorageFromParts({
          year: base.year,
          month: base.month,
          day: base.day,
          hour: this.tempHour,
          minute: this.tempMinute,
          second: 0,
        })
      );
      this.close();
      this.input.focus();
    });
  }

  readTempTime() {
    const hourInput = this.popover.querySelector('[data-cal-hour]');
    const minuteInput = this.popover.querySelector('[data-cal-minute]');
    let hour = Number(hourInput?.value);
    let minute = Number(minuteInput?.value);
    if (!Number.isFinite(hour) || hour < 0 || hour > 23) {
      hour = this.tempHour;
    }
    if (!Number.isFinite(minute) || minute < 0 || minute > 59) {
      minute = this.tempMinute;
    }
    this.tempHour = hour;
    this.tempMinute = minute;
  }
}

class ComboBox {
  constructor(root, options = {}) {
    this.root = root;
    this.trigger = root.querySelector('.combo__trigger');
    this.valueBox = root.querySelector('.combo__value');
    this.panel = root.querySelector('.combo__panel');
    this.search = root.querySelector('.combo__search');
    this.list = root.querySelector('.combo__list');
    this.empty = root.querySelector('.combo__empty');
    this.hidden = root.querySelector('input[type="hidden"]');
    this.placeholder = options.placeholder || '— выберите —';
    this.allowCustom = Boolean(options.allowCustom);
    this.parseCustom = options.parseCustom || ((value) => value.trim() || null);
    this.onChange = options.onChange || (() => {});
    this.options = [];
    this.activeIndex = -1;
    this.open = false;

    this.trigger.addEventListener('click', () => {
      if (this.open) {
        this.close();
      } else {
        this.show();
      }
    });

    this.search.addEventListener('input', () => {
      this.renderOptions(this.search.value);
    });

    this.search.addEventListener('keydown', (event) => this.onSearchKeydown(event));

    document.addEventListener('click', (event) => {
      if (!this.root.contains(event.target)) {
        this.close();
      }
    });
  }

  setOptions(options) {
    const current = this.hidden.value;
    this.options = options;
    if (current) {
      this.setValue(current, { silent: true });
    } else {
      this.renderTrigger(null);
    }
    if (this.open) {
      this.renderOptions(this.search.value);
    }
  }

  getValue() {
    return this.hidden.value;
  }

  setValue(value, { silent = false } = {}) {
    const option = this.options.find((item) => String(item.value) === String(value));
    if (option) {
      this.hidden.value = String(option.value);
      this.renderTrigger(option);
    } else if (this.allowCustom && value) {
      const custom = this.parseCustom(String(value));
      if (custom) {
        this.hidden.value = custom;
        this.renderTrigger({
          value: custom,
          title: formatDate(custom),
          meta: custom,
        });
      } else {
        this.clear({ silent: true });
      }
    } else if (!value) {
      this.clear({ silent: true });
    }

    if (!silent) {
      this.onChange(this.hidden.value);
    }
  }

  clear({ silent = false } = {}) {
    this.hidden.value = '';
    this.renderTrigger(null);
    if (!silent) {
      this.onChange('');
    }
  }

  setError(hasError) {
    this.root.classList.toggle('has-error', hasError);
  }

  show() {
    Object.values(combos).forEach((combo) => {
      if (combo !== this) {
        combo.close();
      }
    });
    this.open = true;
    this.root.classList.add('is-open');
    this.panel.hidden = false;
    this.trigger.setAttribute('aria-expanded', 'true');
    this.search.value = '';
    this.renderOptions('');
    requestAnimationFrame(() => this.search.focus());
  }

  close() {
    if (!this.open) {
      return;
    }
    this.open = false;
    this.root.classList.remove('is-open');
    this.panel.hidden = true;
    this.trigger.setAttribute('aria-expanded', 'false');
    this.activeIndex = -1;
  }

  renderTrigger(option) {
    if (!option) {
      this.valueBox.innerHTML = `<span class="combo__title is-placeholder">${this.placeholder}</span>`;
      return;
    }

    const badge = option.badge
      ? `<span class="combo__badge ${option.badge.className}">${option.badge.text}</span>`
      : '';
    const meta = option.meta ? `<span class="combo__meta">${option.meta}</span>` : '';
    this.valueBox.innerHTML = `
      <span class="combo__title">${option.title}</span>
      ${meta}
      ${badge}
    `;
  }

  renderOptions(query) {
    const needle = query.trim().toLowerCase();
    const filtered = this.options.filter((option) => {
      if (!needle) {
        return true;
      }
      return (option.searchText || `${option.title} ${option.meta || ''}`)
        .toLowerCase()
        .includes(needle);
    });

    this.list.innerHTML = '';
    this.activeIndex = filtered.length ? 0 : -1;
    this.empty.hidden = filtered.length > 0;

    filtered.forEach((option, index) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'combo__option';
      button.dataset.index = String(index);
      if (String(option.value) === this.hidden.value) {
        button.classList.add('is-selected');
      }
      if (index === this.activeIndex) {
        button.classList.add('is-active');
      }

      const badge = option.badge
        ? `<span class="combo__badge ${option.badge.className}">${option.badge.text}</span>`
        : '';
      button.innerHTML = `
        <span class="combo__option-title">${option.title}</span>
        ${option.meta ? `<span class="combo__option-meta">${option.meta}</span>` : ''}
        ${badge}
      `;
      button.addEventListener('click', () => {
        this.setValue(option.value);
        this.close();
        this.trigger.focus();
      });
      button.addEventListener('mouseenter', () => {
        this.activeIndex = index;
        this.syncActive();
      });

      li.appendChild(button);
      this.list.appendChild(li);
    });

    this._filtered = filtered;
  }

  syncActive() {
    [...this.list.querySelectorAll('.combo__option')].forEach((node, index) => {
      node.classList.toggle('is-active', index === this.activeIndex);
    });
  }

  onSearchKeydown(event) {
    const filtered = this._filtered || [];

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!filtered.length) {
        return;
      }
      this.activeIndex = (this.activeIndex + 1) % filtered.length;
      this.syncActive();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!filtered.length) {
        return;
      }
      this.activeIndex = (this.activeIndex - 1 + filtered.length) % filtered.length;
      this.syncActive();
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      if (this.activeIndex >= 0 && filtered[this.activeIndex]) {
        this.setValue(filtered[this.activeIndex].value);
        this.close();
        this.trigger.focus();
        return;
      }
      if (this.allowCustom) {
        const custom = this.parseCustom(this.search.value);
        if (custom) {
          this.setValue(custom);
          this.close();
          this.trigger.focus();
        }
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      this.trigger.focus();
    }
  }
}

function renderRentals() {
  const query = els.search.value.trim();
  const rows = getLatestRentals().filter((rental) => rentalMatchesQuery(rental, query));

  els.tbody.innerHTML = '';
  els.searchEmpty.hidden = rows.length > 0;
  els.searchReset.hidden = query.length === 0;

  rows.slice(0, 15).forEach((rental, index) => {
    const client = findById(state.clients, rental.client_id);
    const car = findById(state.cars, rental.car_id);
    const status = rentalStatus(rental, car);
    const tr = document.createElement('tr');
    if (index === 0) {
      tr.classList.add('is-selected');
    }
    tr.innerHTML = `
      <td>${rental.id}</td>
      <td>${client.full_name}</td>
      <td>
        <div class="car-name">
          <strong>${car.brand} ${car.model}</strong>
          <span>${car.license_plate}${car.status === 'rented' ? ' · в аренде' : ''}</span>
        </div>
      </td>
      <td>
        <div class="car-name">
          <strong>${formatDate(rental.start_date)}</strong>
          <span>до ${formatDate(rental.end_date)}</span>
        </div>
      </td>
      <td class="money">${money(rental.total_price)}</td>
      <td><span class="badge ${status.className}">${status.text}</span></td>
    `;
    els.tbody.appendChild(tr);
  });
}

function clientOptions() {
  return state.clients.map((client) => ({
    value: String(client.id),
    title: client.full_name,
    meta: `№ ${client.id} · ${client.phone}`,
    searchText: `${client.id} ${client.full_name} ${client.phone}`,
    badge: clientHasUnpaidFines(client.id)
      ? { text: 'есть штрафы', className: 'combo__badge--busy' }
      : null,
  }));
}

function carOptions() {
  return state.cars.map((car) => {
    const badge = carStatusBadge(car.status);
    return {
      value: String(car.id),
      title: `${car.brand} ${car.model}`,
      meta: `№ ${car.id} · ${car.license_plate} · ${money(car.daily_price)} ₽/сутки`,
      searchText: `${car.id} ${car.brand} ${car.model} ${car.license_plate} ${carStatusLabel(car.status)}`,
      badge,
    };
  });
}

function serviceOptions() {
  return state.services.map((service) => ({
    value: String(service.id),
    title: service.name,
    meta: `№ ${service.id} · ${money(service.price)} ₽`,
    searchText: `${service.id} ${service.name}`,
  }));
}

function fillCombos() {
  combos.client.setOptions(clientOptions());
  combos.car.setOptions(carOptions());
  combos.service.setOptions(serviceOptions());
}

function refreshCarOptions(selectedId) {
  const current = selectedId ?? combos.car.getValue();
  combos.car.setOptions(carOptions());
  if (current && findById(state.cars, current)) {
    combos.car.setValue(current, { silent: true });
  }
}

function updateSelectionPreview() {
  const client = findById(state.clients, combos.client.getValue());
  const car = findById(state.cars, combos.car.getValue());
  const service = findById(state.services, combos.service.getValue());
  const start = combos.start_date.getValue().trim();
  const end = combos.end_date.getValue().trim();

  if (car) {
    els.visualTitle.textContent = `${car.brand} ${car.model}`;
    els.visualMeta.textContent = `${car.license_plate} · ${money(car.daily_price)} ₽/сутки · ${carStatusLabel(car.status)}`;
    els.sidebarCar.textContent = `${car.brand} ${car.model} · ${car.license_plate}`;
  } else {
    els.visualTitle.textContent = 'Автомобиль не выбран';
    els.visualMeta.textContent = 'Выберите машину в форме';
    els.sidebarCar.textContent = 'Машина не выбрана';
  }

  if (!client || !car || !service || !start || !end) {
    els.selection.textContent = 'Выберите клиента, машину, даты и услугу.';
    return;
  }

  const days = daysBetween(start, end);
  if (!(days > 0)) {
    els.selection.textContent = 'Дата окончания должна быть позже даты начала.';
    return;
  }

  const total = car.daily_price * days + service.price;
  els.selection.textContent =
    `Клиент № ${client.id}, ${client.full_name} · машина № ${car.id}, ${car.brand} ${car.model} ` +
    `(${car.license_plate}) · ${days} сут. · ${service.name} ${money(service.price)} ₽ · ` +
    `итог ${money(total)} ₽`;
}

function validateForm() {
  clearFieldErrors();
  const errors = [];

  const clientId = combos.client.getValue();
  const carId = combos.car.getValue();
  const serviceId = combos.service.getValue();
  const start = combos.start_date.getValue().trim();
  const end = combos.end_date.getValue().trim();

  if (!clientId) {
    setFieldError('client', 'Выберите клиента.');
    errors.push('Клиент не выбран.');
  }
  if (!carId) {
    setFieldError('car', 'Выберите автомобиль.');
    errors.push('Автомобиль не выбран.');
  }
  if (!start) {
    setFieldError('start_date', 'Укажите дату начала.');
    errors.push('Нет даты начала.');
  }
  if (!end) {
    setFieldError('end_date', 'Укажите дату окончания.');
    errors.push('Нет даты окончания.');
  }
  if (!serviceId) {
    setFieldError('service', 'Выберите услугу.');
    errors.push('Услуга не выбрана.');
  }

  const client = findById(state.clients, clientId);
  const car = findById(state.cars, carId);
  const service = findById(state.services, serviceId);

  if (clientId && !client) {
    setFieldError('client', 'Такого клиента нет в справочнике.');
    errors.push('Клиент не найден.');
  }
  if (carId && !car) {
    setFieldError('car', 'Такой машины нет в справочнике.');
    errors.push('Автомобиль не найден.');
  }
  if (serviceId && !service) {
    setFieldError('service', 'Такой услуги нет в справочнике.');
    errors.push('Услуга не найдена.');
  }

  if (start && !DATE_PATTERN.test(start)) {
    setFieldError('start_date', 'Формат: ДД.ММ.ГГГГ ЧЧ:ММ');
    errors.push('Неверный формат даты начала.');
  }
  if (end && !DATE_PATTERN.test(end)) {
    setFieldError('end_date', 'Формат: ДД.ММ.ГГГГ ЧЧ:ММ');
    errors.push('Неверный формат даты окончания.');
  }

  if (start && end && DATE_PATTERN.test(start) && DATE_PATTERN.test(end)) {
    const days = daysBetween(start, end);
    if (!(days > 0)) {
      setFieldError('end_date', 'Окончание должно быть позже начала.');
      errors.push('Неверный период аренды.');
    }
  }

  if (client && clientHasUnpaidFines(client.id)) {
    setFieldError('client', 'У клиента есть неоплаченные штрафы.');
    errors.push(
      `Клиент № ${client.id} не может получить машину: есть неоплаченные штрафы. Выберите другого клиента.`
    );
  }

  if (car && car.status !== 'available') {
    const reason =
      car.status === 'rented'
        ? `Машина № ${car.id} (${car.brand} ${car.model}) уже в аренде. Уберите её из формы или выберите другую.`
        : `Машина № ${car.id} на ремонте. Выберите другую.`;
    setFieldError('car', reason);
    errors.push(reason);
  }

  return {
    ok: errors.length === 0,
    errors,
    client,
    car,
    service,
    start,
    end,
  };
}

function showFormError(message) {
  els.formSuccess.hidden = true;
  els.formError.hidden = false;
  els.formError.textContent = message;
}

function showFormSuccess(html) {
  els.formError.hidden = true;
  els.formSuccess.hidden = false;
  els.formSuccess.innerHTML = html;
}

function createRental(payload) {
  const days = daysBetween(payload.start, payload.end);
  const total = payload.car.daily_price * days + payload.service.price;
  const rentalId = nextId(state.rentals);
  const serviceRowId = nextId(state.rentalServices);

  state.rentals.push({
    id: rentalId,
    client_id: payload.client.id,
    car_id: payload.car.id,
    start_date: payload.start,
    end_date: payload.end,
    total_price: total,
    has_return: false,
  });

  state.rentalServices.push({
    id: serviceRowId,
    rental_id: rentalId,
    service_id: payload.service.id,
    quantity: 1,
    unit_price: payload.service.price,
  });

  payload.car.status = 'rented';
  saveState();

  return { rentalId, total, days };
}

function onSubmit(event) {
  event.preventDefault();
  const check = validateForm();
  if (!check.ok) {
    showFormError(check.errors[0]);
    return;
  }

  const result = createRental(check);
  refreshCarOptions(String(check.car.id));
  updateSelectionPreview();
  renderRentals();

  showFormSuccess(`
    <strong>Договор № ${result.rentalId} оформлен</strong><br>
    Клиент: ${check.client.full_name}<br>
    Машина № ${check.car.id}: ${check.car.brand} ${check.car.model} (${check.car.license_plate}) —
    статус <em>В аренде</em><br>
    Услуга: ${check.service.name}, ${money(check.service.price)} ₽<br>
    Период: ${result.days} сут., сумма ${money(result.total)} ₽
  `);
}

function createCombos() {
  combos.client = new ComboBox(document.querySelector('[data-combo="client"]'), {
    placeholder: '— выберите клиента —',
    onChange: () => onComboChange('client'),
  });
  combos.car = new ComboBox(document.querySelector('[data-combo="car"]'), {
    placeholder: '— выберите автомобиль —',
    onChange: () => onComboChange('car'),
  });
  combos.service = new ComboBox(document.querySelector('[data-combo="service"]'), {
    placeholder: '— выберите услугу —',
    onChange: () => onComboChange('service'),
  });
  combos.start_date = new DateField(document.querySelector('[data-date="start_date"]'), {
    onChange: () => onComboChange('start_date'),
  });
  combos.end_date = new DateField(document.querySelector('[data-date="end_date"]'), {
    onChange: () => onComboChange('end_date'),
  });
}

function bindEvents() {
  els.search.addEventListener('input', renderRentals);
  els.searchReset.addEventListener('click', () => {
    els.search.value = '';
    renderRentals();
    els.search.focus();
  });

  els.form.addEventListener('submit', onSubmit);

  const resetDemo = document.querySelector('#reset-demo');
  if (resetDemo) {
    resetDemo.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(initialData);
      fillCombos();
      setDemoDefaults();
      clearFieldErrors();
      els.formSuccess.hidden = true;
      els.formError.hidden = true;
      updateSelectionPreview();
      renderRentals();
    });
  }
}

function setDemoDefaults() {
  combos.client.setValue(DEMO.clientId, { silent: true });
  combos.car.setValue(DEMO.carId, { silent: true });
  combos.service.setValue(DEMO.serviceId, { silent: true });
  combos.start_date.setValue(DEMO.startDate, { silent: true });
  combos.end_date.setValue(DEMO.endDate, { silent: true });
}

document.addEventListener('DOMContentLoaded', () => {
  cacheElements();
  createCombos();
  fillCombos();
  setDemoDefaults();
  updateSelectionPreview();
  renderRentals();
  bindEvents();
});
