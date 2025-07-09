// // services/userService.ts
// import api from './api';
// import { User } from '@/types/user';

// export const getUsers = async (): Promise<User[]> => {
//   const res = await api.get<User[]>('/users');
//   return res.data;
// };

// export const getUserById = async (id: number): Promise<User> => {
//   const res = await api.get<User>(`/users/${id}`);
//   return res.data;
// };
