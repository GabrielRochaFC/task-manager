import { Request, Response } from "express";
import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import z from "zod";

export class TasksController {
  async createTask(req: Request, res: Response) {
    const bodySchema = z.object({
      title: z.string().min(2).max(100),
      description: z.string().min(2).max(500).optional(),
      priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
      assignedTo: z.uuid(),
      teamId: z.uuid(),
    });

    const { title, description, priority, assignedTo, teamId } =
      bodySchema.parse(req.body);

    // Verify if the user exists
    const userExists = await prisma.user.findUnique({
      where: { id: assignedTo },
    });

    if (!userExists) {
      throw new AppError("User not found", 404);
    }

    // Verify if the team exists
    const teamExists = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!teamExists) {
      throw new AppError("Team not found", 404);
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority,
        assignedTo,
        teamId,
      },
    });

    return res.status(201).json(task);
  }

  async getAllTasks(req: Request, res: Response) {
    const tasks = await prisma.task.findMany({
      include: {
        team: {
          select: {
            name: true,
            description: true,
          },
        },
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return res.status(200).json(tasks);
  }

  async getTaskById(req: Request, res: Response) {
    const paramSchema = z.uuid();
    const id = paramSchema.parse(req.params.id);
    const userId = req.user?.id;
    const role = req.user?.role;

    if (!userId) {
      throw new AppError("User not authenticated", 401);
    }

    const authorizationCondition =
      role === "ADMIN" ? {} : { team: { members: { some: { userId } } } };

    const task = await prisma.task.findUnique({
      where: {
        id,
        ...authorizationCondition,
      },
      include: {
        team: {
          select: {
            name: true,
            description: true,
          },
        },
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    if (!task) {
      throw new AppError("Task not found or access denied", 404);
    }

    return res.status(200).json({ task });
  }

  async getTasksByTeamId(req: Request, res: Response) {
    const paramSchema = z.uuid();
    const teamId = paramSchema.parse(req.params.teamId);

    const tasks = await prisma.task.findMany({
      where: { teamId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return res.status(200).json(tasks);
  }

  async updateTask(req: Request, res: Response) {
    const paramSchema = z.uuid();
    const id = paramSchema.parse(req.params.id);

    const bodySchema = z.object({
      title: z.string().min(2).max(100).optional(),
      description: z.string().min(2).max(500).optional(),
      priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    });

    const { title, description, priority } = bodySchema.parse(req.body);

    const taskExists = await prisma.task.findUnique({
      where: { id },
    });

    if (!taskExists) {
      throw new AppError("Task not found", 404);
    }

    // Check if the user is the assignee or an admin
    if (taskExists.assignedTo !== req.user?.id && req.user?.role !== "ADMIN") {
      throw new AppError("User not authorized to update this task", 403);
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        title,
        description,
        priority,
      },
    });

    return res.status(200).json(task);
  }

  async deleteTask(req: Request, res: Response) {
    const { id } = req.params;

    const taskExists = await prisma.task.findUnique({
      where: { id },
    });

    if (!taskExists) {
      throw new AppError("Task not found", 404);
    }

    await prisma.task.delete({
      where: { id },
    });

    return res.status(204).send();
  }
}
