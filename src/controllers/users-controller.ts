import { Request, Response } from "express";

export class UsersController {
  async create(req: Request, res: Response) {
    return res.json({ message: "User created successfully" });
  }
}
