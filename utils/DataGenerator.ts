import { faker } from '@faker-js/faker';
import { ContactMessage } from '../tests/types';

/**
 * DataGenerator provides factory methods for creating
 * test data objects. Uses @faker-js/faker for randomization.
 */
export class DataGenerator {

    static contactMessage(overrides?: Partial<ContactMessage>): Omit<ContactMessage, 'id' | 'status' | 'created_at'> {
    const subjects = ['Return', 'Warranty', 'Delivery', 'Installation & Repair', 'Finance'];
    return {
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email(),
      subject: faker.helpers.arrayElement(subjects),
      message: faker.lorem.paragraph(),
      ...overrides,
    };
  }
}