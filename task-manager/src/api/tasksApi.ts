import axios from 'axios';
import type { Task } from '../types';

const API = axios.create({ baseURL: 'http://localhost:4000/api/tasks' });

// Get all tasks
export const getAllTasks = async (): Promise<Task[]> => {
  const res = await API.get('/');
  // map _id -> id
  return res.data.map((t: any) => ({ ...t, id: t._id }));
};

// Get single task by id
export const getTaskById = async (id: string): Promise<Task> => {
  const res = await API.get(`/${id}`);
  return { ...res.data, id: res.data._id };
};

// Create task
export const createTask = async (task: Omit<Task, 'id'>): Promise<Task> => {
  const res = await API.post('/', task);
  return { ...res.data, id: res.data._id };
};

// Update task
export const updateTask = async (id: string, data: Partial<Task>): Promise<Task> => {
  const res = await API.put(`/${id}`, data);
  return { ...res.data, id: res.data._id };
};

// Delete task
export const deleteTask = async (id: string): Promise<void> => {
  await API.delete(`/${id}`);
};
