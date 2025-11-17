import { createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../../api/tasksApi';
import type { Task } from '../../types';

// Fetch all tasks
export const fetchTasks = createAsyncThunk<Task[]>(
  'tasks/fetchAll',
  async () => {
    const tasks = await api.getAllTasks();
    return tasks;
  }
);

// Fetch a single task by ID
export const fetchTask = createAsyncThunk<Task, string>(
  'tasks/fetchById',
  async (id: string) => {
    const task = await api.getTaskById(id);
    return task;
  }
);

// Add a new task
export const addTask = createAsyncThunk<Task, Omit<Task, 'id'>>(
  'tasks/add',
  async (taskData: Omit<Task, 'id'>) => {
    const newTask = await api.createTask(taskData);
    return newTask;
  }
);

// Edit a task (or toggle status)
export const editTask = createAsyncThunk<Task, { id: string; data: Partial<Task> }>(
  'tasks/edit',
  async ({ id, data }) => {
    const updatedTask = await api.updateTask(id, data);
    return updatedTask;
  }
);

// Remove a task
export const removeTask = createAsyncThunk<string, string>(
  'tasks/remove',
  async (id: string) => {
    await api.deleteTask(id);
    return id; // return the ID to remove it from Redux state
  }
);
