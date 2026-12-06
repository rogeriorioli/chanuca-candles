// Chanucá 2026 (25 de Kislev de 5787).
// A primeira vela é acesa ao anoitecer de sexta, 4 de dezembro de 2026,
// e a festa termina ao anoitecer de sábado, 12 de dezembro.
// Mês 11 = dezembro (Date usa meses base 0).
const FIRST_NIGHT = new Date(2026, 11, 4);
const LAST_DAY = new Date(2026, 11, 12);
const MS_PER_DAY = 1000 * 60 * 60 * 24;

const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

// Diferença em dias de calendário (imune a horário de verão).
const calendarDiff = (from, to) =>
  Math.round((startOfDay(to) - startOfDay(from)) / MS_PER_DAY);

// 0 = ainda não começou; 1..8 = noite correspondente; 8 depois do fim (mostra a hanukiá completa).
export const getChanukahDay = (date = new Date()) => {
  if (startOfDay(date) < FIRST_NIGHT) return 0;
  if (startOfDay(date) > LAST_DAY) return 8;
  return Math.min(calendarDiff(FIRST_NIGHT, date) + 1, 8);
};

export const getDaysUntilChanukah = (date = new Date()) =>
  Math.max(calendarDiff(date, FIRST_NIGHT), 0);

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export const CHANUKAH_DAYS = Array.from({ length: 8 }, (_, i) => {
  const d = new Date(FIRST_NIGHT.getFullYear(), FIRST_NIGHT.getMonth(), FIRST_NIGHT.getDate() + i);
  return { day: i + 1, date: `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` };
});

export const hasChanukahEnded = (date = new Date()) => startOfDay(date) > LAST_DAY;
