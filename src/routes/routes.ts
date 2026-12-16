import { Router } from "express";
import userController from "../controllers/userController";
import schemaValidator from "../middlewares/schemaValidator";
import createUserSchema from "../schemas/createUserSchema";
import authUserSchema from "../schemas/authUserSchema";
import jwtverify from "../middlewares/authenticator";

const routes = Router();

routes.post("/user", schemaValidator(createUserSchema), (request, response) => userController.insert(request, response));
routes.get("/user", schemaValidator(authUserSchema), (request, response) => userController.authenticate(request, response));

routes.use(jwtverify);


export default routes; 