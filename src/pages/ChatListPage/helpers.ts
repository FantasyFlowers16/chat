import type { MsgItem } from '@/types/chat';
import { faker } from '@faker-js/faker';

export const generateMessages = (min: number = 10, max: number = 25): MsgItem[] => {
  const count = faker.number.int({ min, max });
  return Array.from({ length: count }, () => ({
    text: faker.lorem.paragraph(),
    time: faker.date.recent(),
    fromMe: faker.datatype.boolean(),
    id: faker.string.uuid()
  }));
};
