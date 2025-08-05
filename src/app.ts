import express, { type Application } from "express";
import { routes } from "./routes";
import { errorHandling } from "./middlewares/error-handling";

const app: Application = express();

app.use(express.json());
app.use(routes);
app.use(errorHandling);

export { app };
