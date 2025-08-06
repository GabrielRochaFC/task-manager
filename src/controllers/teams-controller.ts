import { prisma } from "@/database/prisma";
import { Request, Response } from "express";
import z from "zod";

export class TeamsController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z.string().min(1),
      description: z.string().optional(),
    });

    const { name, description } = bodySchema.parse(req.body);

    const team = await prisma.team.create({
      data: {
        name,
        description,
      },
    });

    return res.status(201).json(team);
  }

  // get all teams
  async index(req: Request, res: Response) {
    const teams = await prisma.team.findMany();
    return res.status(200).json(teams);
  }
}
