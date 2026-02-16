import { apiClient } from "./client";
import type { User, AddUserDto } from "../../types/user/user";


export const getUser = async (email: string): Promise<User> => {
  const res = await apiClient.get<User>(`/users/getUser`, 
    { params: { email }
  });
  return res.data;
}

export const addUser = async (userData: AddUserDto): Promise<User> => {
  const res = await apiClient.post<User>("/users/addUser", userData);
  return res.data;
}

export const getAllUsers = async (): Promise<User[]> => {
  const res = await apiClient.get<User[]>("/users/getAllUsers");
  return res.data;
}

export const updateUser = async (id: string, role: string): Promise<User> => {
  const res = await apiClient.put<User>(`/users/updateUser/${id}`, { role });
  return res.data;
}