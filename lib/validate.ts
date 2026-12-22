export type Booking = { name: string; phone: string; date: string };
export type Errors = Partial<Record<keyof Booking, string>>;

export function validateBooking(input: Partial<Booking>): Errors {
  const errors: Errors = {};
  if (typeof input.name !== 'string' || input.name.trim().length < 2) errors.name = 'Enter your name';
  if (typeof input.phone !== 'string' || !/^\+?[\d\s-]{7,20}$/.test(input.phone)) errors.phone = 'Enter a valid phone number';
  if (typeof input.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) errors.date = 'Pick a date';
  return errors;
}
