import { Router } from "express";
import UserController from "../controllers/userController";
import schemaValidator from "../middlewares/schemaValidator";
import createUserSchema from "../schemas/createUserSchema";
import authUserSchema from "../schemas/authUserSchema";
import jwtverify from "../middlewares/authenticator";
import createProjectSchema from "../schemas/createProjectSchema";
import projectController from "../controllers/projectController";

const routes = Router();

routes.post("/user", schemaValidator(createUserSchema), (request, response) => UserController.insert(request, response));
routes.get("/user", schemaValidator(authUserSchema), (request, response) => UserController.authenticate(request, response));

routes.use(jwtverify);
routes.post("/projects", schemaValidator(createProjectSchema), (request, response) => projectController.createProject(request, response));

export default routes; 