import type { User } from '../types/User';

/**
 * Fetches user data from the JSONPlaceholder API.
 * @returns A promise that resolves to an array of User objects.
 * @throws An error if the network response is not ok.
 */
export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data: User[] = await response.json();
  return data;
};