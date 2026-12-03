export type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

export const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com', isActive: true },
  { id: 2, name: 'Bob', email: 'bob@example.com', isActive: false },
  { id: 3, name: 'Carol', email: 'carol@example.com', isActive: true },
];
