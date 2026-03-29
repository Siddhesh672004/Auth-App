import Task, { ITask } from './task.model';
import { AppError } from '../../middleware/error.middleware';
import mongoose from 'mongoose';

export class TaskService {
  async createTask(
    title: string,
    description: string,
    status: 'todo' | 'in-progress' | 'done',
    priority: 'low' | 'medium' | 'high',
    ownerId: string
  ): Promise<ITask> {
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      owner: ownerId,
    });

    return task;
  }

  // admin sees all tasks with owner info, regular users only see their own
  async getAllTasks(userId: string, role: string, status?: string): Promise<ITask[]> {
    const query: any = role === 'admin' ? {} : { owner: userId };

    if (status && ['todo', 'in-progress', 'done'].includes(status)) {
      query.status = status;
    }

    const tasks = await Task.find(query)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });

    return tasks;
  }

  async getTaskById(taskId: string, ownerId: string): Promise<ITask> {
    const task = await Task.findOne({ _id: taskId, owner: ownerId });

    if (!task) {
      throw new AppError('Task not found or you do not have permission to view it', 404);
    }

    return task;
  }

  async updateTask(
    taskId: string,
    ownerId: string,
    updates: Partial<ITask>
  ): Promise<ITask> {
    const task = await Task.findOne({ _id: taskId, owner: ownerId });

    if (!task) {
      throw new AppError('Task not found or you do not have permission to update it', 404);
    }

    const allowedUpdates = ['title', 'description', 'status', 'priority'];
    const updateKeys = Object.keys(updates);

    updateKeys.forEach((key) => {
      if (allowedUpdates.includes(key)) {
        (task as any)[key] = (updates as any)[key];
      }
    });

    await task.save();

    return task;
  }

  async deleteTask(taskId: string, ownerId: string): Promise<void> {
    const task = await Task.findOne({ _id: taskId, owner: ownerId });

    if (!task) {
      throw new AppError('Task not found or you do not have permission to delete it', 404);
    }

    await Task.findByIdAndDelete(taskId);
  }

  async getTaskStats(ownerId: string): Promise<{
    total: number;
    todo: number;
    inProgress: number;
    done: number;
  }> {
    const total = await Task.countDocuments({ owner: ownerId });
    const todo = await Task.countDocuments({ owner: ownerId, status: 'todo' });
    const inProgress = await Task.countDocuments({ owner: ownerId, status: 'in-progress' });
    const done = await Task.countDocuments({ owner: ownerId, status: 'done' });

    return { total, todo, inProgress, done };
  }
}
