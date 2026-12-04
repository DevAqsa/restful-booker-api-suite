import { Booking } from './types';

const firstNames = ['Ava', 'Liam', 'Noah', 'Mia', 'Zara', 'Omar', 'Sara', 'Ali'];
const lastNames = ['Khan', 'Smith', 'Brown', 'Ahmed', 'Lee', 'Garcia', 'Patel'];
const needs = ['Breakfast', 'Late checkout', 'Airport pickup', 'Extra pillows'];

const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const isoDate = (offsetDays: number): string => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  const start = 1 + Math.floor(Math.random() * 30);
  return {
    firstname: pick(firstNames),
    lastname: `${pick(lastNames)}${Date.now() % 100000}`,
    totalprice: 50 + Math.floor(Math.random() * 950),
    depositpaid: Math.random() > 0.5,
    bookingdates: { checkin: isoDate(start), checkout: isoDate(start + 3) },
    additionalneeds: pick(needs),
    ...overrides,
  };
}
