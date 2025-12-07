import { expect } from '@playwright/test';
import apiPath from '../../data/api/api-path.json';
import bookingApiData from '../../data/api/booking-api.json';
import { test } from '../../fixtures/hook-fixture';

test(
  '[Booking-001] Get All Bookings Id',
  {
    tag: ['@API', '@UAT'],
    annotation: { type: 'Test Case Link', description: 'link' }
  },
  async ({ request }) => {
    const response = await request.get(apiPath.booking_path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain(bookingApiData.content_type);
    expect(response.statusText()).toBe('OK');
    const bookings = await response.json();

    expect(bookings.length).toBeGreaterThan(0);
  }
);

test(
  "[Booking-002] Get Booking Ids with Firstname 'Mark'",
  {
    tag: ['@API', '@UAT'],
    annotation: { type: 'Test Case Link', description: 'link' }
  },
  async ({ request }) => {
    const response = await request.get(`${apiPath.booking_path}/${bookingApiData.booking_detail_id}`);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    const bookingDetails = await response.json();

    expect(bookingDetails.firstname).toBe(bookingApiData.first_name);
  }
);

test(
  '[Booking-003] Create New Booking',
  {
    tag: ['@API', '@UAT'],
    annotation: { type: 'Test Case Link', description: 'link' }
  },
  async ({ request }) => {
    const response = await request.post(apiPath.booking_path, {
      data: bookingApiData.creating_booking
    });
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    const newBooking = await response.json();
    expect(newBooking.booking).toMatchObject(bookingApiData.creating_booking);
  }
);
