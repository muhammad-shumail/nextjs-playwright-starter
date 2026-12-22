import type { Page } from '@playwright/test';

export class BookingPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async book(name: string, phone: string, date: string) {
    await this.page.getByLabel('Name').fill(name);
    await this.page.getByLabel('Phone').fill(phone);
    await this.page.getByLabel('Visit date').fill(date);
    await this.page.getByRole('button', { name: 'Book visit' }).click();
  }
}
