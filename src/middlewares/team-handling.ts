import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { Request, Response, NextFunction } from "express";
import z from "zod";

// A middleware to check if a user is a member of the team specified in req.params.teamId
export const isTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const paramSchema = z.uuid();
  const teamId = paramSchema.parse(req.params.teamId);
  const userId = req.user?.id;
  const role = req.user?.role;

  if (role === "ADMIN") {
    return next(); // Admins can access anything
  }

  if (!teamId) {
    throw new AppError("Team ID is required for this route", 400);
  }

  const membership = await prisma.team.findFirst({
    where: {
      id: teamId,
      members: {
        some: { userId },
      },
    },
  });

  if (!membership) {
    throw new AppError("Access denied: You are not a member of this team", 403);
  }

  next(); // User is a member, proceed to the controller
};
