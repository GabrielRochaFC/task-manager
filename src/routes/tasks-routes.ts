import { TasksController } from "@/controllers/tasks-controller";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { isTeamMember } from "@/middlewares/team-handling";
import { verifyUserAuthorization } from "@/middlewares/verify-user-authorization";
import { Router } from "express";

const tasksRoutes = Router();

const tasksController = new TasksController();

tasksRoutes.use(ensureAuthenticated);

tasksRoutes.post(
  "/",
  verifyUserAuthorization(["ADMIN"]),
  tasksController.createTask
);
tasksRoutes.get(
  "/",
  verifyUserAuthorization(["ADMIN"]),
  tasksController.getAllTasks
);
tasksRoutes.get("/:id", tasksController.getTaskById);
tasksRoutes.get(
  "/team/:teamId",
  isTeamMember,
  tasksController.getTasksByTeamId
);
tasksRoutes.patch("/:id", tasksController.updateTask);
tasksRoutes.delete(
  "/:id",
  verifyUserAuthorization(["ADMIN"]),
  tasksController.deleteTask
);

export { tasksRoutes };
