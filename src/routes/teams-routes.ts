import { TeamsController } from "@/controllers/teams-controller";
import { TeamMembersController } from "@/controllers/team-members-controller";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { verifyUserAuthorization } from "@/middlewares/verify-user-authorization";
import { Router } from "express";

const teamsRoutes = Router();
const teamsController = new TeamsController();
const teamMembersController = new TeamMembersController();

teamsRoutes.use(ensureAuthenticated, verifyUserAuthorization(["ADMIN"]));

teamsRoutes.post("/", teamsController.create);
teamsRoutes.get("/", teamsController.index);

teamsRoutes.post("/:teamId", teamMembersController.addMember);
teamsRoutes.delete("/:teamId", teamMembersController.removeMember);
teamsRoutes.get("/:teamId", teamMembersController.showTeamMembers);

export { teamsRoutes };
