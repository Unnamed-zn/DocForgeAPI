import { Router } from "express";
import userController from "../controllers/userController";
import schemaValidator from "../middlewares/schemaValidator";
import createUserSchema from "../schemas/createUser.schema";

const routes = Router();

routes.post("/user", schemaValidator(createUserSchema), (request, response) => userController.insert(request, response));

export default routes;