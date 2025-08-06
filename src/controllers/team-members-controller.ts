import { Request, Response } from "express";
import z from "zod";
import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";

export class TeamMembersController {
  async addMember(req: Request, res: Response) {
    const paramSchema = z.uuid();
    const bodySchema = z.object({
      userId: z.uuid(),
    });

    const teamId = paramSchema.parse(req.params.teamId);
    const { userId } = bodySchema.parse(req.body);

    // check if team exists
    const team = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!team) {
      throw new AppError("Team not found", 404);
    }

    // check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    // check if user is already a member of the team
    const existingMember = await prisma.teamMember.findFirst({
      where: { teamId, userId },
    });

    if (existingMember) {
      throw new AppError("User is already a member of the team", 409);
    }
    await prisma.teamMember.create({
      data: {
        teamId,
        userId,
      },
    });

    return res.status(204).json();
  }

  async removeMember(req: Request, res: Response) {
    const paramSchema = z.uuid();
    const bodySchema = z.object({
      userId: z.uuid(),
    });

    const teamId = paramSchema.parse(req.params.teamId);
    const { userId } = bodySchema.parse(req.body);

    // check if team exists
    const team = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!team) {
      throw new AppError("Team not found", 404);
    }

    // check if user is a member of the team
    const existingMember = await prisma.teamMember.findFirst({
      where: { teamId, userId },
    });

    if (!existingMember) {
      throw new AppError("User is not a member of the team", 404);
    }

    await prisma.teamMember.delete({
      where: { id: existingMember.id },
    });

    return res.status(204).json();
  }

  async showTeamMembers(req: Request, res: Response) {
    const paramSchema = z.uuid();
    const teamId = paramSchema.parse(req.params.teamId);

    const team = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!team) {
      throw new AppError("Team not found", 404);
    }

    const members = await prisma.teamMember.findMany({
      where: { teamId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return res.json(members.map((member) => member.user));
  }
}
